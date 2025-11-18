import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { Plus } from 'lucide-react';
import POCard from '@/components/purchase-orders/POCard';
import POFilters from '@/components/purchase-orders/POFilters';
import { POStatus } from '@/lib/types';

interface SearchParams {
  status?: POStatus;
  vendor?: string;
}

export default async function PurchaseOrdersPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  let query = supabase
    .from('purchase_orders')
    .select('*, vendors(name)')
    .order('created_at', { ascending: false });

  // Apply filters
  if (searchParams.status) {
    query = query.eq('status', searchParams.status);
  }

  if (searchParams.vendor) {
    query = query.eq('vendor_id', searchParams.vendor);
  }

  const { data: orders, error } = await query;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Purchase Orders</h1>
          <p className="mt-2 text-gray-600">
            Manage and track all purchase orders
          </p>
        </div>
        <Link
          href="/purchase-orders/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Create PO
        </Link>
      </div>

      {/* Filters */}
      <POFilters />

      {/* Orders List */}
      {error ? (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
          Error loading purchase orders: {error.message}
        </div>
      ) : orders && orders.length > 0 ? (
        <div className="space-y-4">
          {orders.map((order: any) => (
            <POCard key={order.id} order={order} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No purchase orders found
          </h3>
          <p className="text-gray-600 mb-4">
            Create your first purchase order to get started
          </p>
          <Link
            href="/purchase-orders/new"
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Create PO
          </Link>
        </div>
      )}
    </div>
  );
}
