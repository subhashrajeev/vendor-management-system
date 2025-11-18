import { supabase } from '@/lib/supabase';
import { formatDateTime } from '@/lib/utils';
import { FileText, Package, Star } from 'lucide-react';

export default async function RecentActivity() {
  // Fetch recent purchase orders
  const { data: recentPOs } = await supabase
    .from('purchase_orders')
    .select('*, vendors(name)')
    .order('created_at', { ascending: false })
    .limit(5);

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
      </div>
      <div className="divide-y divide-gray-200">
        {recentPOs && recentPOs.length > 0 ? (
          recentPOs.map((po: any) => (
            <div key={po.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <FileText className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900">
                    Purchase Order {po.po_number}
                  </p>
                  <p className="text-sm text-gray-600">
                    {po.vendors?.name || 'Unknown Vendor'} - {po.project_name || 'General Stock'}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {formatDateTime(po.created_at)}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    po.status === 'received' ? 'bg-green-100 text-green-800' :
                    po.status === 'ordered' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {po.status}
                  </span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="px-6 py-8 text-center text-gray-500">
            No recent activity
          </div>
        )}
      </div>
    </div>
  );
}
