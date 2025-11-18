import { notFound } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import PODetail from '@/components/purchase-orders/PODetail';

export default async function PurchaseOrderDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const { data: order, error } = await supabase
    .from('purchase_orders')
    .select('*, vendors(*)')
    .eq('id', params.id)
    .single();

  if (error || !order) {
    notFound();
  }

  return (
    <div className="max-w-5xl mx-auto">
      <PODetail order={order} />
    </div>
  );
}
