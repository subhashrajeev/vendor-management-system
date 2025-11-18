import Link from 'next/link';
import { Calendar, Package, TrendingUp, ExternalLink } from 'lucide-react';
import { PurchaseOrder } from '@/lib/types';
import { formatCurrency, formatDate, getStatusColor, isDelayed } from '@/lib/utils';

interface POCardProps {
  order: any; // Includes vendor data from join
}

export default function POCard({ order }: POCardProps) {
  const delayed = order.status !== 'received' && order.status !== 'cancelled' &&
                  isDelayed(order.expected_delivery_date);

  return (
    <Link href={`/purchase-orders/${order.id}`}>
      <div className={`bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6 border-l-4 ${
        delayed ? 'border-red-500' : 'border-primary-500'
      }`}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h3 className="text-xl font-semibold text-gray-900">
                {order.po_number}
              </h3>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                {order.status}
              </span>
              {delayed && (
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                  Delayed
                </span>
              )}
            </div>
            <p className="text-gray-600">
              {order.vendors?.name || 'Unknown Vendor'}
            </p>
            {order.project_name && (
              <p className="text-sm text-gray-500">
                Project: {order.project_name}
              </p>
            )}
          </div>
          <ExternalLink className="w-5 h-5 text-gray-400" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div>
            <p className="text-sm text-gray-600 mb-1">Total Amount</p>
            <p className="text-lg font-semibold text-gray-900">
              {formatCurrency(order.total_amount)}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-600 mb-1">Items</p>
            <div className="flex items-center gap-1">
              <Package className="w-4 h-4 text-gray-400" />
              <p className="text-lg font-semibold text-gray-900">
                {Array.isArray(order.items) ? order.items.length : 0}
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-600 mb-1">Order Date</p>
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4 text-gray-400" />
              <p className="text-sm font-medium text-gray-900">
                {formatDate(order.created_at)}
              </p>
            </div>
          </div>

          {order.expected_delivery_date && (
            <div>
              <p className="text-sm text-gray-600 mb-1">Expected Delivery</p>
              <p className={`text-sm font-medium ${delayed ? 'text-red-600' : 'text-gray-900'}`}>
                {formatDate(order.expected_delivery_date)}
              </p>
            </div>
          )}
        </div>

        {order.notes && (
          <p className="text-sm text-gray-600 line-clamp-2">
            {order.notes}
          </p>
        )}
      </div>
    </Link>
  );
}
