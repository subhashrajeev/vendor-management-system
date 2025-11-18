'use client';

import { useState } from 'react';
import { DollarSign, FileText, Star, Upload } from 'lucide-react';
import PriceListTable from './PriceListTable';
import OrderHistory from './OrderHistory';
import ReviewsList from './ReviewsList';

interface VendorTabsProps {
  vendor: any;
}

export default function VendorTabs({ vendor }: VendorTabsProps) {
  const [activeTab, setActiveTab] = useState('prices');

  const tabs = [
    { id: 'prices', label: 'Price List', icon: DollarSign, count: vendor.prices?.length || 0 },
    { id: 'orders', label: 'Orders', icon: FileText, count: vendor.orders?.length || 0 },
    { id: 'reviews', label: 'Reviews', icon: Star, count: vendor.reviews?.length || 0 },
    { id: 'documents', label: 'Documents', icon: Upload, count: vendor.documents?.length || 0 },
  ];

  return (
    <div className="bg-white rounded-lg shadow">
      {/* Tab Headers */}
      <div className="border-b border-gray-200">
        <nav className="flex -mb-px">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                }`}
              >
                <Icon className="w-5 h-5" />
                {tab.label}
                {tab.count > 0 && (
                  <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                    activeTab === tab.id
                      ? 'bg-primary-100 text-primary-600'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {activeTab === 'prices' && <PriceListTable vendor={vendor} prices={vendor.prices || []} />}
        {activeTab === 'orders' && <OrderHistory orders={vendor.orders || []} />}
        {activeTab === 'reviews' && <ReviewsList reviews={vendor.reviews || []} />}
        {activeTab === 'documents' && (
          <div className="text-center py-12 text-gray-500">
            <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <p>Document management coming soon</p>
          </div>
        )}
      </div>
    </div>
  );
}
