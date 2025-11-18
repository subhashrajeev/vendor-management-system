export interface Vendor {
  id: string;
  name: string;
  contact_person?: string;
  phone?: string;
  email?: string;
  categories: string[];
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  gst_no?: string;
  bank_info_encrypted?: string;
  rating: number;
  total_orders: number;
  is_favorite: boolean;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface VendorPrice {
  id: string;
  vendor_id: string;
  sku: string;
  description: string;
  unit: string;
  price: number;
  min_order_qty: number;
  category?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface POItem {
  sku: string;
  description: string;
  qty: number;
  unit: string;
  price: number;
  total: number;
}

export type POStatus = 'draft' | 'sent' | 'ordered' | 'partial' | 'received' | 'cancelled';

export interface PurchaseOrder {
  id: string;
  po_number: string;
  vendor_id: string;
  project_id?: string;
  project_name?: string;
  items: POItem[];
  subtotal: number;
  tax_amount: number;
  total_amount: number;
  status: POStatus;
  expected_delivery_date?: string;
  actual_delivery_date?: string;
  notes?: string;
  created_by?: string;
  created_at: string;
  updated_at: string;
}

export interface VendorReview {
  id: string;
  vendor_id: string;
  po_id?: string;
  rating: number;
  quality_rating?: number;
  delivery_rating?: number;
  on_time?: boolean;
  notes?: string;
  created_by?: string;
  created_at: string;
}

export interface VendorDocument {
  id: string;
  vendor_id: string;
  file_name: string;
  file_type?: string;
  file_url: string;
  file_size?: number;
  description?: string;
  uploaded_at: string;
}

export interface Notification {
  id: string;
  type: string;
  reference_id?: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface VendorWithDetails extends Vendor {
  prices?: VendorPrice[];
  reviews?: VendorReview[];
  purchase_orders?: PurchaseOrder[];
  documents?: VendorDocument[];
}

export const VENDOR_CATEGORIES = [
  'plywood',
  'laminates',
  'hardware',
  'veneers',
  'tools',
  'paints',
  'adhesives',
  'electrical',
  'plumbing',
  'other'
] as const;

export const PO_STATUSES: POStatus[] = [
  'draft',
  'sent',
  'ordered',
  'partial',
  'received',
  'cancelled'
];
