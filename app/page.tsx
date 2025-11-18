import Link from 'next/link';
import {
  Users,
  ShoppingCart,
  Star,
  TrendingUp,
  Package,
  FileText,
  Bell
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import StatsCard from '@/components/StatsCard';
import RecentActivity from '@/components/RecentActivity';

async function getDashboardStats() {
  const [vendorsData, ordersData, reviewsData, notificationsData] = await Promise.all([
    supabase.from('vendors').select('*', { count: 'exact' }),
    supabase.from('purchase_orders').select('*', { count: 'exact' }),
    supabase.from('vendor_reviews').select('rating'),
    supabase.from('notifications').select('*', { count: 'exact' }).eq('is_read', false),
  ]);

  const totalVendors = vendorsData.count || 0;
  const totalOrders = ordersData.count || 0;
  const avgRating = reviewsData.data?.length
    ? (reviewsData.data.reduce((sum, r) => sum + r.rating, 0) / reviewsData.data.length).toFixed(1)
    : '0.0';
  const unreadNotifications = notificationsData.count || 0;

  // Calculate total order value
  const totalValue = ordersData.data?.reduce((sum, order) => sum + (order.total_amount || 0), 0) || 0;

  return {
    totalVendors,
    totalOrders,
    avgRating,
    unreadNotifications,
    totalValue,
  };
}

export default async function Home() {
  const stats = await getDashboardStats();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Vendor & Supplier Management
          </h1>
          <p className="mt-2 text-gray-600">
            IVR INTERIORS - Dashboard Overview
          </p>
        </div>
        <Link
          href="/vendors/new"
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          Add New Vendor
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Vendors"
          value={stats.totalVendors}
          icon={Users}
          trend="+12%"
          trendUp={true}
        />
        <StatsCard
          title="Purchase Orders"
          value={stats.totalOrders}
          icon={ShoppingCart}
          trend="+23%"
          trendUp={true}
        />
        <StatsCard
          title="Average Rating"
          value={stats.avgRating}
          icon={Star}
          trend="+0.3"
          trendUp={true}
        />
        <StatsCard
          title="Notifications"
          value={stats.unreadNotifications}
          icon={Bell}
          trend=""
          trendUp={false}
        />
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/vendors"
            className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all"
          >
            <Users className="w-8 h-8 text-primary-600" />
            <div>
              <h3 className="font-semibold text-gray-900">Vendor Directory</h3>
              <p className="text-sm text-gray-600">View all vendors</p>
            </div>
          </Link>

          <Link
            href="/purchase-orders/new"
            className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all"
          >
            <ShoppingCart className="w-8 h-8 text-primary-600" />
            <div>
              <h3 className="font-semibold text-gray-900">Create PO</h3>
              <p className="text-sm text-gray-600">New purchase order</p>
            </div>
          </Link>

          <Link
            href="/purchase-orders"
            className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all"
          >
            <FileText className="w-8 h-8 text-primary-600" />
            <div>
              <h3 className="font-semibold text-gray-900">PO History</h3>
              <p className="text-sm text-gray-600">View all orders</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Recent Activity */}
      <RecentActivity />
    </div>
  );
}
