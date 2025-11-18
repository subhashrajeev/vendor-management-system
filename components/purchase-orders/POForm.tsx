'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Trash2, Save, Loader2 } from 'lucide-react';
import { POItem } from '@/lib/types';
import { formatCurrency, calculateTax } from '@/lib/utils';

interface POFormProps {
  vendors: Array<{ id: string; name: string }>;
  order?: any;
}

export default function POForm({ vendors, order }: POFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedVendor, setSelectedVendor] = useState(order?.vendor_id || '');
  const [loadingPrices, setLoadingPrices] = useState(false);
  const [vendorPrices, setVendorPrices] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    vendor_id: order?.vendor_id || '',
    project_name: order?.project_name || '',
    expected_delivery_date: order?.expected_delivery_date || '',
    notes: order?.notes || '',
    status: order?.status || 'draft',
  });

  const [items, setItems] = useState<POItem[]>(
    order?.items || [
      { sku: '', description: '', qty: 1, unit: '', price: 0, total: 0 },
    ]
  );

  // Fetch vendor price list when vendor is selected
  const handleVendorChange = async (vendorId: string) => {
    setSelectedVendor(vendorId);
    setFormData({ ...formData, vendor_id: vendorId });

    if (vendorId) {
      setLoadingPrices(true);
      try {
        const response = await fetch(`/api/vendors/${vendorId}/prices`);
        if (response.ok) {
          const prices = await response.json();
          setVendorPrices(prices);
        }
      } catch (err) {
        console.error('Error loading prices:', err);
      } finally {
        setLoadingPrices(false);
      }
    } else {
      setVendorPrices([]);
    }
  };

  const addItem = () => {
    setItems([
      ...items,
      { sku: '', description: '', qty: 1, unit: '', price: 0, total: 0 },
    ]);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: keyof POItem, value: any) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };

    // Calculate total
    if (field === 'qty' || field === 'price') {
      newItems[index].total = newItems[index].qty * newItems[index].price;
    }

    setItems(newItems);
  };

  const selectPriceItem = (index: number, priceItem: any) => {
    updateItem(index, 'sku', priceItem.sku);
    updateItem(index, 'description', priceItem.description);
    updateItem(index, 'unit', priceItem.unit);
    updateItem(index, 'price', priceItem.price);
    updateItem(index, 'qty', priceItem.min_order_qty);
  };

  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  const tax = calculateTax(subtotal);
  const total = subtotal + tax;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const poData = {
        ...formData,
        items,
        subtotal,
        tax_amount: tax,
        total_amount: total,
      };

      const endpoint = order
        ? `/api/purchase-orders/${order.id}`
        : '/api/purchase-orders';
      const method = order ? 'PUT' : 'POST';

      const response = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(poData),
      });

      if (!response.ok) {
        throw new Error('Failed to save purchase order');
      }

      const data = await response.json();
      router.push(`/purchase-orders/${data.id}`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
          {error}
        </div>
      )}

      {/* PO Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Vendor <span className="text-red-500">*</span>
          </label>
          <select
            required
            value={formData.vendor_id}
            onChange={(e) => handleVendorChange(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="">Select Vendor</option>
            {vendors.map((vendor) => (
              <option key={vendor.id} value={vendor.id}>
                {vendor.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Project Name
          </label>
          <input
            type="text"
            value={formData.project_name}
            onChange={(e) =>
              setFormData({ ...formData, project_name: e.target.value })
            }
            placeholder="Optional"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Expected Delivery Date
          </label>
          <input
            type="date"
            value={formData.expected_delivery_date}
            onChange={(e) =>
              setFormData({ ...formData, expected_delivery_date: e.target.value })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Status
          </label>
          <select
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="draft">Draft</option>
            <option value="sent">Sent</option>
            <option value="ordered">Ordered</option>
            <option value="partial">Partially Received</option>
            <option value="received">Received</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Items */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Items</h3>
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-2 px-3 py-1 text-sm bg-primary-100 text-primary-700 rounded-lg hover:bg-primary-200 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Item
          </button>
        </div>

        <div className="space-y-4">
          {items.map((item, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg p-4 space-y-3"
            >
              <div className="flex items-start justify-between">
                <h4 className="font-medium text-gray-900">Item {index + 1}</h4>
                {items.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              {vendorPrices.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Quick Select from Price List
                  </label>
                  <select
                    onChange={(e) => {
                      const price = vendorPrices.find((p) => p.id === e.target.value);
                      if (price) selectPriceItem(index, price);
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  >
                    <option value="">-- Select Item --</option>
                    {vendorPrices.map((price) => (
                      <option key={price.id} value={price.id}>
                        {price.sku} - {price.description} ({formatCurrency(price.price)}/{price.unit})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
                <div className="md:col-span-1">
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    SKU
                  </label>
                  <input
                    type="text"
                    value={item.sku}
                    onChange={(e) => updateItem(index, 'sku', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <input
                    type="text"
                    value={item.description}
                    onChange={(e) =>
                      updateItem(index, 'description', e.target.value)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Qty
                  </label>
                  <input
                    type="number"
                    value={item.qty}
                    onChange={(e) =>
                      updateItem(index, 'qty', parseFloat(e.target.value) || 0)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Unit
                  </label>
                  <input
                    type="text"
                    value={item.unit}
                    onChange={(e) => updateItem(index, 'unit', e.target.value)}
                    placeholder="pcs"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Price
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={item.price}
                    onChange={(e) =>
                      updateItem(index, 'price', parseFloat(e.target.value) || 0)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                </div>
              </div>

              <div className="text-right">
                <span className="text-sm text-gray-600">Total: </span>
                <span className="font-semibold text-gray-900">
                  {formatCurrency(item.total)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Totals */}
      <div className="border-t pt-4">
        <div className="max-w-md ml-auto space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-600">Subtotal:</span>
            <span className="font-semibold">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Tax (18%):</span>
            <span className="font-semibold">{formatCurrency(tax)}</span>
          </div>
          <div className="flex justify-between text-lg border-t pt-2">
            <span className="font-bold text-gray-900">Total:</span>
            <span className="font-bold text-primary-600">
              {formatCurrency(total)}
            </span>
          </div>
        </div>
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Notes
        </label>
        <textarea
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          rows={3}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
      </div>

      {/* Submit */}
      <div className="flex items-center gap-4 pt-4 border-t">
        <button
          type="submit"
          disabled={loading || !formData.vendor_id || items.length === 0}
          className="inline-flex items-center gap-2 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="w-5 h-5" />
              {order ? 'Update PO' : 'Create PO'}
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
