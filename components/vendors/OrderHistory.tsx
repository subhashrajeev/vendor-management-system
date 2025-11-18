import Link from 'next/link';
import { FileText, ExternalLink } from 'lucide-react';
import { PurchaseOrder } from '@/lib/types';
import { formatCurrency, formatDate, getStatusColor } from '@/lib/utils';

interface OrderHistoryProps {
  orders: PurchaseOrder[];
}

export default function OrderHistory({ orders }: OrderHistoryProps) {
  if (orders.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <FileText className="w-12 h-12 mx-auto mb-4 text-gray-400" />
        <p>No purchase orders yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <Link
          key={order.id}
          href={`/purchase-orders/${order.id}`}
          className="block border border-gray-200 rounded-lg p-4 hover:border-primary-500 hover:shadow-md transition-all"
        >
          <div className="flex items-start justify-between mb-3">
            <div>
              <h4 className="font-semibold text-gray-900">{order.po_number}</h4>
              <p className="text-sm text-gray-600">
                {order.project_name || 'General Stock'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                {order.status}
              </span>
              <ExternalLink className="w-4 h-4 text-gray-400" />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <p className="text-gray-600">Total Amount</p>
              <p className="font-semibold text-gray-900">
                {formatCurrency(order.total_amount)}
              </p>
            </div>
            <div>
              <p className="text-gray-600">Items</p>
              <p className="font-semibold text-gray-900">
                {Array.isArray(order.items) ? order.items.length : 0}
              </p>
            </div>
            <div>
              <p className="text-gray-600">Order Date</p>
              <p className="font-semibold text-gray-900">
                {formatDate(order.created_at)}
              </p>
            </div>
            {order.expected_delivery_date && (
              <div>
                <p className="text-gray-600">Expected Delivery</p>
                <p className="font-semibold text-gray-900">
                  {formatDate(order.expected_delivery_date)}
                </p>
              </div>
            )}
          </div>

          {order.notes && (
            <p className="mt-3 text-sm text-gray-600 line-clamp-2">
              {order.notes}
            </p>
          )}
        </Link>
      ))}
    </div>
  );
}
