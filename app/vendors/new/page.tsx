import VendorForm from '@/components/vendors/VendorForm';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NewVendorPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <Link
          href="/vendors"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Vendors
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">Add New Vendor</h1>
        <p className="mt-2 text-gray-600">
          Create a new vendor profile with contact details and categories
        </p>
      </div>

      {/* Form */}
      <div className="bg-white rounded-lg shadow">
        <VendorForm />
      </div>
    </div>
  );
}
