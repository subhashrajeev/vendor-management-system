-- Seed data for Vendor Management System
-- This includes sample vendors, price lists, and purchase orders

-- Insert sample vendors
INSERT INTO vendors (id, name, contact_person, phone, email, categories, address, city, state, pincode, gst_no, rating, is_favorite, notes) VALUES
(
    '11111111-1111-1111-1111-111111111111',
    'Premium Ply Suppliers',
    'Rajesh Kumar',
    '+91-9876543210',
    'rajesh@premiumply.com',
    '["plywood", "laminates"]'::jsonb,
    '123 Industrial Area, Phase 2',
    'Mumbai',
    'Maharashtra',
    '400001',
    '27AABCU9603R1ZM',
    4.5,
    true,
    'Excellent quality plywood. Always delivers on time.'
),
(
    '22222222-2222-2222-2222-222222222222',
    'Hardware Hub',
    'Amit Patel',
    '+91-9876543211',
    'amit@hardwarehub.com',
    '["hardware", "tools"]'::jsonb,
    '456 Market Road',
    'Bangalore',
    'Karnataka',
    '560001',
    '29AABCU9603R1ZN',
    4.2,
    true,
    'Wide range of hardware items. Competitive pricing.'
),
(
    '33333333-3333-3333-3333-333333333333',
    'Elite Laminates Co.',
    'Priya Sharma',
    '+91-9876543212',
    'priya@elitelaminates.com',
    '["laminates", "veneers"]'::jsonb,
    '789 Trade Center',
    'Delhi',
    'Delhi',
    '110001',
    '07AABCU9603R1ZO',
    4.8,
    true,
    'Premium laminates and veneers. High-end finishes available.'
);

-- Insert vendor price lists
INSERT INTO vendor_prices (vendor_id, sku, description, unit, price, min_order_qty, category) VALUES
-- Premium Ply Suppliers
('11111111-1111-1111-1111-111111111111', 'PLY-BWP-19MM', 'BWP Grade Plywood 19mm (8x4 ft)', 'sheet', 2800.00, 5, 'plywood'),
('11111111-1111-1111-1111-111111111111', 'PLY-BWP-12MM', 'BWP Grade Plywood 12mm (8x4 ft)', 'sheet', 1850.00, 5, 'plywood'),
('11111111-1111-1111-1111-111111111111', 'PLY-BWR-19MM', 'BWR Grade Plywood 19mm (8x4 ft)', 'sheet', 2400.00, 5, 'plywood'),
('11111111-1111-1111-1111-111111111111', 'PLY-MR-12MM', 'MR Grade Plywood 12mm (8x4 ft)', 'sheet', 1450.00, 10, 'plywood'),
('11111111-1111-1111-1111-111111111111', 'LAM-SUN-8X4', 'Sunmica Laminate 1mm (8x4 ft)', 'sheet', 1200.00, 5, 'laminates'),

-- Hardware Hub
('22222222-2222-2222-2222-222222222222', 'HNG-BRASS-4IN', 'Brass Hinges 4 inch', 'pair', 180.00, 10, 'hardware'),
('22222222-2222-2222-2222-222222222222', 'HNG-SS-3IN', 'Stainless Steel Hinges 3 inch', 'pair', 220.00, 10, 'hardware'),
('22222222-2222-2222-2222-222222222222', 'LCK-GODREJ', 'Godrej Door Lock', 'piece', 850.00, 5, 'hardware'),
('22222222-2222-2222-2222-222222222222', 'SCR-8G-1IN', 'Wood Screws 8G x 1 inch', 'box', 120.00, 5, 'hardware'),
('22222222-2222-2222-2222-222222222222', 'HND-ALUMINIUM', 'Aluminium Cabinet Handle 6 inch', 'piece', 95.00, 20, 'hardware'),
('22222222-2222-2222-2222-222222222222', 'CHN-BRASS-6FT', 'Brass Chain 6mm x 6ft', 'piece', 450.00, 5, 'hardware'),

-- Elite Laminates Co.
('33333333-3333-3333-3333-333333333333', 'LAM-HGL-8X4-WHT', 'High Gloss Laminate White (8x4 ft)', 'sheet', 1850.00, 5, 'laminates'),
('33333333-3333-3333-3333-333333333333', 'LAM-HGL-8X4-BLK', 'High Gloss Laminate Black (8x4 ft)', 'sheet', 1900.00, 5, 'laminates'),
('33333333-3333-3333-3333-333333333333', 'LAM-MAT-8X4-OAK', 'Matte Laminate Oak Wood Finish (8x4 ft)', 'sheet', 1650.00, 5, 'laminates'),
('33333333-3333-3333-3333-333333333333', 'VEN-TEAK-8X4', 'Natural Teak Veneer (8x4 ft)', 'sheet', 3200.00, 3, 'veneers'),
('33333333-3333-3333-3333-333333333333', 'VEN-WALNUT-8X4', 'Natural Walnut Veneer (8x4 ft)', 'sheet', 2800.00, 3, 'veneers');

-- Insert sample purchase orders
INSERT INTO purchase_orders (id, po_number, vendor_id, project_name, items, subtotal, tax_amount, total_amount, status, expected_delivery_date, actual_delivery_date, created_by) VALUES
(
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'PO-000001',
    '11111111-1111-1111-1111-111111111111',
    'Residential Villa - Whitefield',
    '[
        {"sku": "PLY-BWP-19MM", "description": "BWP Grade Plywood 19mm (8x4 ft)", "qty": 25, "unit": "sheet", "price": 2800.00, "total": 70000.00},
        {"sku": "PLY-BWP-12MM", "description": "BWP Grade Plywood 12mm (8x4 ft)", "qty": 15, "unit": "sheet", "price": 1850.00, "total": 27750.00}
    ]'::jsonb,
    97750.00,
    17595.00,
    115345.00,
    'received',
    '2024-01-15',
    '2024-01-14',
    'admin'
),
(
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    'PO-000002',
    '22222222-2222-2222-2222-222222222222',
    'Commercial Office - Koramangala',
    '[
        {"sku": "HNG-BRASS-4IN", "description": "Brass Hinges 4 inch", "qty": 50, "unit": "pair", "price": 180.00, "total": 9000.00},
        {"sku": "LCK-GODREJ", "description": "Godrej Door Lock", "qty": 12, "unit": "piece", "price": 850.00, "total": 10200.00},
        {"sku": "HND-ALUMINIUM", "description": "Aluminium Cabinet Handle 6 inch", "qty": 100, "unit": "piece", "price": 95.00, "total": 9500.00}
    ]'::jsonb,
    28700.00,
    5166.00,
    33866.00,
    'received',
    '2024-01-20',
    '2024-01-20',
    'admin'
),
(
    'cccccccc-cccc-cccc-cccc-cccccccccccc',
    'PO-000003',
    '33333333-3333-3333-3333-333333333333',
    'Luxury Apartment - Indiranagar',
    '[
        {"sku": "LAM-HGL-8X4-WHT", "description": "High Gloss Laminate White (8x4 ft)", "qty": 20, "unit": "sheet", "price": 1850.00, "total": 37000.00},
        {"sku": "VEN-TEAK-8X4", "description": "Natural Teak Veneer (8x4 ft)", "qty": 10, "unit": "sheet", "price": 3200.00, "total": 32000.00}
    ]'::jsonb,
    69000.00,
    12420.00,
    81420.00,
    'ordered',
    '2024-02-05',
    NULL,
    'admin'
),
(
    'dddddddd-dddd-dddd-dddd-dddddddddddd',
    'PO-000004',
    '11111111-1111-1111-1111-111111111111',
    'Showroom Renovation - MG Road',
    '[
        {"sku": "PLY-BWR-19MM", "description": "BWR Grade Plywood 19mm (8x4 ft)", "qty": 30, "unit": "sheet", "price": 2400.00, "total": 72000.00},
        {"sku": "LAM-SUN-8X4", "description": "Sunmica Laminate 1mm (8x4 ft)", "qty": 25, "unit": "sheet", "price": 1200.00, "total": 30000.00}
    ]'::jsonb,
    102000.00,
    18360.00,
    120360.00,
    'sent',
    '2024-02-10',
    NULL,
    'admin'
);

-- Insert vendor reviews
INSERT INTO vendor_reviews (vendor_id, po_id, rating, quality_rating, delivery_rating, on_time, notes, created_by) VALUES
(
    '11111111-1111-1111-1111-111111111111',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    5,
    5,
    5,
    true,
    'Excellent quality plywood. Delivered one day early. All sheets were properly packed.',
    'admin'
),
(
    '22222222-2222-2222-2222-222222222222',
    'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
    4,
    4,
    5,
    true,
    'Good quality hardware. Delivered on time. One lock had a minor scratch but was replaced immediately.',
    'admin'
),
(
    '11111111-1111-1111-1111-111111111111',
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    4,
    5,
    4,
    true,
    'Great product quality. Would recommend for premium projects.',
    'admin'
);

-- Insert sample notifications
INSERT INTO notifications (type, reference_id, message) VALUES
('po_sent', 'cccccccc-cccc-cccc-cccc-cccccccccccc', 'Purchase Order PO-000003 sent to Elite Laminates Co.'),
('po_sent', 'dddddddd-dddd-dddd-dddd-dddddddddddd', 'Purchase Order PO-000004 sent to Premium Ply Suppliers'),
('delayed_delivery', 'cccccccc-cccc-cccc-cccc-cccccccccccc', 'PO-000003 expected delivery date approaching. No updates received from vendor.');
