import { notFound } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import VendorHeader from '@/components/vendors/VendorHeader';
import VendorTabs from '@/components/vendors/VendorTabs';

export default async function VendorDetailPage({
  params,
}: {
  params: { id: string };
}) {
  // Fetch vendor details
  const { data: vendor, error } = await supabase
    .from('vendors')
    .select('*')
    .eq('id', params.id)
    .single();

  if (error || !vendor) {
    notFound();
  }

  // Fetch related data
  const [pricesData, ordersData, reviewsData, documentsData] = await Promise.all([
    supabase
      .from('vendor_prices')
      .select('*')
      .eq('vendor_id', params.id)
      .order('category', { ascending: true }),
    supabase
      .from('purchase_orders')
      .select('*')
      .eq('vendor_id', params.id)
      .order('created_at', { ascending: false }),
    supabase
      .from('vendor_reviews')
      .select('*')
      .eq('vendor_id', params.id)
      .order('created_at', { ascending: false }),
    supabase
      .from('vendor_documents')
      .select('*')
      .eq('vendor_id', params.id)
      .order('uploaded_at', { ascending: false }),
  ]);

  const vendorWithDetails = {
    ...vendor,
    prices: pricesData.data || [],
    orders: ordersData.data || [],
    reviews: reviewsData.data || [],
    documents: documentsData.data || [],
  };

  return (
    <div className="space-y-6">
      <VendorHeader vendor={vendor} />
      <VendorTabs vendor={vendorWithDetails} />
    </div>
  );
}
