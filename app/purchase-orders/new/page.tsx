import { supabase } from '@/lib/supabase';
import POForm from '@/components/purchase-orders/POForm';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default async function NewPOPage() {
  // Fetch vendors for dropdown
  const { data: vendors } = await supabase
    .from('vendors')
    .select('id, name')
    .order('name', { ascending: true });

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <Link
          href="/purchase-orders"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Purchase Orders
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">Create Purchase Order</h1>
        <p className="mt-2 text-gray-600">
          Create a new purchase order for materials and supplies
        </p>
      </div>

      {/* Form */}
      <div className="bg-white rounded-lg shadow">
        <POForm vendors={vendors || []} />
      </div>
    </div>
  );
}
