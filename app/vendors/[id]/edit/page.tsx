import { notFound } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import VendorForm from '@/components/vendors/VendorForm';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default async function EditVendorPage({
  params,
}: {
  params: { id: string };
}) {
  const { data: vendor, error } = await supabase
    .from('vendors')
    .select('*')
    .eq('id', params.id)
    .single();

  if (error || !vendor) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <Link
          href={`/vendors/${params.id}`}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Vendor
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">Edit Vendor</h1>
        <p className="mt-2 text-gray-600">
          Update vendor information for {vendor.name}
        </p>
      </div>

      {/* Form */}
      <div className="bg-white rounded-lg shadow">
        <VendorForm vendor={vendor} />
      </div>
    </div>
  );
}
