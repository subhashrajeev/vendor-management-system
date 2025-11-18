import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { Plus, Search } from 'lucide-react';
import VendorCard from '@/components/vendors/VendorCard';
import VendorFilters from '@/components/vendors/VendorFilters';

interface SearchParams {
  search?: string;
  category?: string;
  favorite?: string;
}

export default async function VendorsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  let query = supabase
    .from('vendors')
    .select('*')
    .order('name', { ascending: true });

  // Apply filters
  if (searchParams.search) {
    query = query.or(`name.ilike.%${searchParams.search}%,contact_person.ilike.%${searchParams.search}%`);
  }

  if (searchParams.category) {
    query = query.contains('categories', [searchParams.category]);
  }

  if (searchParams.favorite === 'true') {
    query = query.eq('is_favorite', true);
  }

  const { data: vendors, error } = await query;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Vendor Directory</h1>
          <p className="mt-2 text-gray-600">
            Manage your suppliers and vendors
          </p>
        </div>
        <Link
          href="/vendors/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Vendor
        </Link>
      </div>

      {/* Filters */}
      <VendorFilters />

      {/* Vendor Grid */}
      {error ? (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
          Error loading vendors: {error.message}
        </div>
      ) : vendors && vendors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vendors.map((vendor: any) => (
            <VendorCard key={vendor.id} vendor={vendor} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No vendors found
          </h3>
          <p className="text-gray-600 mb-4">
            {searchParams.search || searchParams.category
              ? 'Try adjusting your search or filters'
              : 'Get started by adding your first vendor'}
          </p>
          <Link
            href="/vendors/new"
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Add Vendor
          </Link>
        </div>
      )}
    </div>
  );
}
