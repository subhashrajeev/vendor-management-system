import Link from 'next/link';
import { Edit, Heart, MapPin, Phone, Mail, Star, Package } from 'lucide-react';
import { Vendor } from '@/lib/types';
import { getRatingColor } from '@/lib/utils';

interface VendorHeaderProps {
  vendor: Vendor;
}

export default function VendorHeader({ vendor }: VendorHeaderProps) {
  const categories = Array.isArray(vendor.categories) ? vendor.categories : [];

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-8">
        {/* Top Section */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-gray-900">{vendor.name}</h1>
              {vendor.is_favorite && (
                <Heart className="w-6 h-6 text-red-500 fill-current" />
              )}
            </div>
            {vendor.contact_person && (
              <p className="text-lg text-gray-600">
                Contact: {vendor.contact_person}
              </p>
            )}
          </div>
          <Link
            href={`/vendors/${vendor.id}/edit`}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            <Edit className="w-4 h-4" />
            Edit
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
              <Star className={`w-5 h-5 ${getRatingColor(vendor.rating)} fill-current`} />
              <span className={`text-2xl font-bold ${getRatingColor(vendor.rating)}`}>
                {vendor.rating.toFixed(1)}
              </span>
            </div>
            <p className="text-sm text-gray-600">Rating</p>
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
              <Package className="w-5 h-5 text-gray-600" />
              <span className="text-2xl font-bold text-gray-900">
                {vendor.total_orders}
              </span>
            </div>
            <p className="text-sm text-gray-600">Total Orders</p>
          </div>
        </div>

        {/* Categories */}
        {categories.length > 0 && (
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Categories</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((category: string) => (
                <span
                  key={category}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800"
                >
                  {category}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Contact Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {vendor.phone && (
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm text-gray-600">Phone</p>
                <p className="font-medium text-gray-900">{vendor.phone}</p>
              </div>
            </div>
          )}

          {vendor.email && (
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="font-medium text-gray-900">{vendor.email}</p>
              </div>
            </div>
          )}

          {(vendor.address || vendor.city) && (
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gray-400 mt-1" />
              <div>
                <p className="text-sm text-gray-600">Address</p>
                <p className="font-medium text-gray-900">
                  {vendor.address && <span>{vendor.address}<br /></span>}
                  {vendor.city && vendor.state && (
                    <span>{vendor.city}, {vendor.state}</span>
                  )}
                  {vendor.pincode && <span> - {vendor.pincode}</span>}
                </p>
              </div>
            </div>
          )}

          {vendor.gst_no && (
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 flex items-center justify-center">
                <span className="text-sm font-bold text-gray-400">GST</span>
              </div>
              <div>
                <p className="text-sm text-gray-600">GST Number</p>
                <p className="font-medium text-gray-900">{vendor.gst_no}</p>
              </div>
            </div>
          )}
        </div>

        {/* Notes */}
        {vendor.notes && (
          <div className="border-t pt-4">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Notes</h3>
            <p className="text-gray-600">{vendor.notes}</p>
          </div>
        )}
      </div>
    </div>
  );
}
