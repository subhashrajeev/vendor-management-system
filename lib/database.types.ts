export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      vendors: {
        Row: {
          id: string
          name: string
          contact_person: string | null
          phone: string | null
          email: string | null
          categories: Json
          address: string | null
          city: string | null
          state: string | null
          pincode: string | null
          gst_no: string | null
          bank_info_encrypted: string | null
          rating: number
          total_orders: number
          is_favorite: boolean
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          contact_person?: string | null
          phone?: string | null
          email?: string | null
          categories?: Json
          address?: string | null
          city?: string | null
          state?: string | null
          pincode?: string | null
          gst_no?: string | null
          bank_info_encrypted?: string | null
          rating?: number
          total_orders?: number
          is_favorite?: boolean
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          contact_person?: string | null
          phone?: string | null
          email?: string | null
          categories?: Json
          address?: string | null
          city?: string | null
          state?: string | null
          pincode?: string | null
          gst_no?: string | null
          bank_info_encrypted?: string | null
          rating?: number
          total_orders?: number
          is_favorite?: boolean
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      vendor_prices: {
        Row: {
          id: string
          vendor_id: string
          sku: string
          description: string
          unit: string
          price: number
          min_order_qty: number
          category: string | null
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          vendor_id: string
          sku: string
          description: string
          unit: string
          price: number
          min_order_qty?: number
          category?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          vendor_id?: string
          sku?: string
          description?: string
          unit?: string
          price?: number
          min_order_qty?: number
          category?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      purchase_orders: {
        Row: {
          id: string
          po_number: string
          vendor_id: string
          project_id: string | null
          project_name: string | null
          items: Json
          subtotal: number
          tax_amount: number
          total_amount: number
          status: string
          expected_delivery_date: string | null
          actual_delivery_date: string | null
          notes: string | null
          created_by: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          po_number: string
          vendor_id: string
          project_id?: string | null
          project_name?: string | null
          items: Json
          subtotal: number
          tax_amount?: number
          total_amount: number
          status?: string
          expected_delivery_date?: string | null
          actual_delivery_date?: string | null
          notes?: string | null
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          po_number?: string
          vendor_id?: string
          project_id?: string | null
          project_name?: string | null
          items?: Json
          subtotal?: number
          tax_amount?: number
          total_amount?: number
          status?: string
          expected_delivery_date?: string | null
          actual_delivery_date?: string | null
          notes?: string | null
          created_by?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      vendor_reviews: {
        Row: {
          id: string
          vendor_id: string
          po_id: string | null
          rating: number
          quality_rating: number | null
          delivery_rating: number | null
          on_time: boolean | null
          notes: string | null
          created_by: string | null
          created_at: string
        }
        Insert: {
          id?: string
          vendor_id: string
          po_id?: string | null
          rating: number
          quality_rating?: number | null
          delivery_rating?: number | null
          on_time?: boolean | null
          notes?: string | null
          created_by?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          vendor_id?: string
          po_id?: string | null
          rating?: number
          quality_rating?: number | null
          delivery_rating?: number | null
          on_time?: boolean | null
          notes?: string | null
          created_by?: string | null
          created_at?: string
        }
      }
      vendor_documents: {
        Row: {
          id: string
          vendor_id: string
          file_name: string
          file_type: string | null
          file_url: string
          file_size: number | null
          description: string | null
          uploaded_at: string
        }
        Insert: {
          id?: string
          vendor_id: string
          file_name: string
          file_type?: string | null
          file_url: string
          file_size?: number | null
          description?: string | null
          uploaded_at?: string
        }
        Update: {
          id?: string
          vendor_id?: string
          file_name?: string
          file_type?: string | null
          file_url?: string
          file_size?: number | null
          description?: string | null
          uploaded_at?: string
        }
      }
      favorite_vendors: {
        Row: {
          id: string
          vendor_id: string
          category: string | null
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          vendor_id: string
          category?: string | null
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          vendor_id?: string
          category?: string | null
          notes?: string | null
          created_at?: string
        }
      }
      notifications: {
        Row: {
          id: string
          type: string
          reference_id: string | null
          message: string
          is_read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          type: string
          reference_id?: string | null
          message: string
          is_read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          type?: string
          reference_id?: string | null
          message?: string
          is_read?: boolean
          created_at?: string
        }
      }
    }
    Views: {}
    Functions: {
      generate_po_number: {
        Args: {}
        Returns: string
      }
    }
    Enums: {}
  }
}
