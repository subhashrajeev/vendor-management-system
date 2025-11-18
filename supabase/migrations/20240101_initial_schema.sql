-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Vendors table
CREATE TABLE vendors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    contact_person VARCHAR(255),
    phone VARCHAR(20),
    email VARCHAR(255),
    categories JSONB DEFAULT '[]'::jsonb, -- Array of categories: ["plywood", "laminates", "hardware"]
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    pincode VARCHAR(10),
    gst_no VARCHAR(50), -- Encrypted in application
    bank_info_encrypted TEXT, -- Encrypted JSON: {account_no, ifsc, bank_name, upi_id}
    rating DECIMAL(3,2) DEFAULT 0, -- Average rating
    total_orders INTEGER DEFAULT 0,
    is_favorite BOOLEAN DEFAULT false,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Vendor price lists
CREATE TABLE vendor_prices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    vendor_id UUID NOT NULL REFERENCES vendors(id) ON DELETE CASCADE,
    sku VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    unit VARCHAR(50) NOT NULL, -- pcs, sq.ft, kg, etc.
    price DECIMAL(10,2) NOT NULL,
    min_order_qty DECIMAL(10,2) DEFAULT 1,
    category VARCHAR(100), -- plywood, laminates, hardware, etc.
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(vendor_id, sku)
);

-- Purchase orders
CREATE TABLE purchase_orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    po_number VARCHAR(50) NOT NULL UNIQUE,
    vendor_id UUID NOT NULL REFERENCES vendors(id) ON DELETE RESTRICT,
    project_id UUID, -- Optional: link to project if integrated
    project_name VARCHAR(255), -- Project name for reference
    items JSONB NOT NULL, -- Array of {sku, description, qty, unit, price, total}
    subtotal DECIMAL(12,2) NOT NULL,
    tax_amount DECIMAL(12,2) DEFAULT 0,
    total_amount DECIMAL(12,2) NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'draft', -- draft, sent, ordered, partial, received, cancelled
    expected_delivery_date DATE,
    actual_delivery_date DATE,
    notes TEXT,
    created_by VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Vendor reviews and ratings
CREATE TABLE vendor_reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    vendor_id UUID NOT NULL REFERENCES vendors(id) ON DELETE CASCADE,
    po_id UUID REFERENCES purchase_orders(id) ON DELETE SET NULL,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    quality_rating INTEGER CHECK (quality_rating >= 1 AND quality_rating <= 5),
    delivery_rating INTEGER CHECK (delivery_rating >= 1 AND delivery_rating <= 5),
    on_time BOOLEAN,
    notes TEXT,
    created_by VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Vendor documents/catalogs
CREATE TABLE vendor_documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    vendor_id UUID NOT NULL REFERENCES vendors(id) ON DELETE CASCADE,
    file_name VARCHAR(255) NOT NULL,
    file_type VARCHAR(50), -- pdf, image, excel
    file_url TEXT NOT NULL, -- Supabase storage URL
    file_size INTEGER,
    description TEXT,
    uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Favorite vendors for quick access
CREATE TABLE favorite_vendors (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    vendor_id UUID NOT NULL REFERENCES vendors(id) ON DELETE CASCADE,
    category VARCHAR(100),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Notification preferences and logs
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    type VARCHAR(50) NOT NULL, -- delayed_delivery, reorder_threshold, po_sent
    reference_id UUID, -- PO ID or Vendor ID
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX idx_vendors_name ON vendors(name);
CREATE INDEX idx_vendors_categories ON vendors USING GIN(categories);
CREATE INDEX idx_vendors_rating ON vendors(rating DESC);
CREATE INDEX idx_vendor_prices_vendor ON vendor_prices(vendor_id);
CREATE INDEX idx_vendor_prices_sku ON vendor_prices(sku);
CREATE INDEX idx_vendor_prices_category ON vendor_prices(category);
CREATE INDEX idx_po_vendor ON purchase_orders(vendor_id);
CREATE INDEX idx_po_status ON purchase_orders(status);
CREATE INDEX idx_po_date ON purchase_orders(created_at DESC);
CREATE INDEX idx_po_number ON purchase_orders(po_number);
CREATE INDEX idx_reviews_vendor ON vendor_reviews(vendor_id);
CREATE INDEX idx_documents_vendor ON vendor_documents(vendor_id);

-- Function to update vendor rating based on reviews
CREATE OR REPLACE FUNCTION update_vendor_rating()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE vendors
    SET rating = (
        SELECT COALESCE(AVG(rating), 0)
        FROM vendor_reviews
        WHERE vendor_id = NEW.vendor_id
    ),
    updated_at = NOW()
    WHERE id = NEW.vendor_id;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-update vendor rating
CREATE TRIGGER trigger_update_vendor_rating
AFTER INSERT OR UPDATE ON vendor_reviews
FOR EACH ROW
EXECUTE FUNCTION update_vendor_rating();

-- Function to update vendor total orders
CREATE OR REPLACE FUNCTION update_vendor_total_orders()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.status = 'received' AND (OLD.status IS NULL OR OLD.status != 'received') THEN
        UPDATE vendors
        SET total_orders = total_orders + 1,
            updated_at = NOW()
        WHERE id = NEW.vendor_id;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-increment vendor total orders
CREATE TRIGGER trigger_update_vendor_total_orders
AFTER UPDATE ON purchase_orders
FOR EACH ROW
EXECUTE FUNCTION update_vendor_total_orders();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at trigger to relevant tables
CREATE TRIGGER update_vendors_updated_at BEFORE UPDATE ON vendors
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_vendor_prices_updated_at BEFORE UPDATE ON vendor_prices
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_purchase_orders_updated_at BEFORE UPDATE ON purchase_orders
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to generate PO number
CREATE OR REPLACE FUNCTION generate_po_number()
RETURNS TEXT AS $$
DECLARE
    next_num INTEGER;
    po_num TEXT;
BEGIN
    SELECT COALESCE(MAX(CAST(SUBSTRING(po_number FROM 'PO-(\d+)') AS INTEGER)), 0) + 1
    INTO next_num
    FROM purchase_orders
    WHERE po_number ~ '^PO-\d+$';

    po_num := 'PO-' || LPAD(next_num::TEXT, 6, '0');
    RETURN po_num;
END;
$$ LANGUAGE plpgsql;

-- Enable Row Level Security (RLS) - Optional but recommended for production
ALTER TABLE vendors ENABLE ROW LEVEL SECURITY;
ALTER TABLE vendor_prices ENABLE ROW LEVEL SECURITY;
ALTER TABLE purchase_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE vendor_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE vendor_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorite_vendors ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (adjust based on your auth requirements)
CREATE POLICY "Allow public read access on vendors" ON vendors FOR SELECT USING (true);
CREATE POLICY "Allow public insert on vendors" ON vendors FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update on vendors" ON vendors FOR UPDATE USING (true);
CREATE POLICY "Allow public delete on vendors" ON vendors FOR DELETE USING (true);

CREATE POLICY "Allow public access on vendor_prices" ON vendor_prices FOR ALL USING (true);
CREATE POLICY "Allow public access on purchase_orders" ON purchase_orders FOR ALL USING (true);
CREATE POLICY "Allow public access on vendor_reviews" ON vendor_reviews FOR ALL USING (true);
CREATE POLICY "Allow public access on vendor_documents" ON vendor_documents FOR ALL USING (true);
CREATE POLICY "Allow public access on favorite_vendors" ON favorite_vendors FOR ALL USING (true);
CREATE POLICY "Allow public access on notifications" ON notifications FOR ALL USING (true);
