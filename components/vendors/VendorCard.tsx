import Link from 'next/link';
import { MapPin, Phone, Mail, Star, Heart } from 'lucide-react';
import { Vendor } from '@/lib/types';
import { getRatingColor } from '@/lib/utils';

interface VendorCardProps {
  vendor: Vendor;
}

export default function VendorCard({ vendor }: VendorCardProps) {
  const categories = Array.isArray(vendor.categories)
    ? vendor.categories
    : [];

  return (
    <Link href={`/vendors/${vendor.id}`}>
      <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-6 h-full">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 hover:text-primary-600">
              {vendor.name}
            </h3>
            {vendor.contact_person && (
              <p className="text-sm text-gray-600">{vendor.contact_person}</p>
            )}
          </div>
          {vendor.is_favorite && (
            <Heart className="w-5 h-5 text-red-500 fill-current" />
          )}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <Star className={`w-5 h-5 ${getRatingColor(vendor.rating)} fill-current`} />
          <span className={`font-semibold ${getRatingColor(vendor.rating)}`}>
            {vendor.rating.toFixed(1)}
          </span>
          <span className="text-sm text-gray-500">
            ({vendor.total_orders} orders)
          </span>
        </div>

        {/* Categories */}
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.slice(0, 3).map((category: string) => (
              <span
                key={category}
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800"
              >
                {category}
              </span>
            ))}
            {categories.length > 3 && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                +{categories.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Contact Info */}
        <div className="space-y-2 text-sm text-gray-600">
          {vendor.phone && (
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>{vendor.phone}</span>
            </div>
          )}
          {vendor.email && (
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <span className="truncate">{vendor.email}</span>
            </div>
          )}
          {vendor.city && (
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>{vendor.city}{vendor.state && `, ${vendor.state}`}</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
