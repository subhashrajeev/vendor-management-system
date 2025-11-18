'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Edit, Printer, Download, Star } from 'lucide-react';
import { formatCurrency, formatDate, getStatusColor } from '@/lib/utils';

interface PODetailProps {
  order: any;
}

export default function PODetail({ order }: PODetailProps) {
  const router = useRouter();
  const [showReviewModal, setShowReviewModal] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/purchase-orders"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Purchase Orders
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">{order.po_number}</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
          >
            <Printer className="w-4 h-4" />
            Print
          </button>
          <Link
            href={`/purchase-orders/${order.id}/edit`}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            <Edit className="w-4 h-4" />
            Edit
          </Link>
        </div>
      </div>

      {/* PO Info */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
          <div>
            <p className="text-sm text-gray-600 mb-1">Vendor</p>
            <Link
              href={`/vendors/${order.vendor_id}`}
              className="font-semibold text-primary-600 hover:text-primary-700"
            >
              {order.vendors?.name}
            </Link>
          </div>

          <div>
            <p className="text-sm text-gray-600 mb-1">Status</p>
            <span
              className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                order.status
              )}`}
            >
              {order.status}
            </span>
          </div>

          <div>
            <p className="text-sm text-gray-600 mb-1">Order Date</p>
            <p className="font-semibold text-gray-900">
              {formatDate(order.created_at)}
            </p>
          </div>

          {order.expected_delivery_date && (
            <div>
              <p className="text-sm text-gray-600 mb-1">Expected Delivery</p>
              <p className="font-semibold text-gray-900">
                {formatDate(order.expected_delivery_date)}
              </p>
            </div>
          )}
        </div>

        {order.project_name && (
          <div className="mb-6">
            <p className="text-sm text-gray-600 mb-1">Project</p>
            <p className="font-semibold text-gray-900">{order.project_name}</p>
          </div>
        )}

        {order.notes && (
          <div className="border-t pt-4">
            <p className="text-sm text-gray-600 mb-1">Notes</p>
            <p className="text-gray-900">{order.notes}</p>
          </div>
        )}
      </div>

      {/* Items Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h2 className="text-xl font-semibold text-gray-900">Order Items</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  SKU
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Description
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                  Qty
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                  Unit
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                  Price
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                  Total
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {order.items.map((item: any, index: number) => (
                <tr key={index}>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {item.sku}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {item.description}
                  </td>
                  <td className="px-6 py-4 text-sm text-right text-gray-900">
                    {item.qty}
                  </td>
                  <td className="px-6 py-4 text-sm text-right text-gray-600">
                    {item.unit}
                  </td>
                  <td className="px-6 py-4 text-sm text-right text-gray-900">
                    {formatCurrency(item.price)}
                  </td>
                  <td className="px-6 py-4 text-sm text-right font-semibold text-gray-900">
                    {formatCurrency(item.total)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="px-6 py-4 bg-gray-50 border-t">
          <div className="max-w-md ml-auto space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-semibold">
                {formatCurrency(order.subtotal)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Tax:</span>
              <span className="font-semibold">
                {formatCurrency(order.tax_amount)}
              </span>
            </div>
            <div className="flex justify-between text-lg border-t pt-2">
              <span className="font-bold text-gray-900">Total:</span>
              <span className="font-bold text-primary-600">
                {formatCurrency(order.total_amount)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Review Button */}
      {order.status === 'received' && (
        <div className="bg-white rounded-lg shadow p-6">
          <button
            onClick={() => setShowReviewModal(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
          >
            <Star className="w-5 h-5" />
            Rate This Vendor
          </button>
        </div>
      )}
    </div>
  );
}
