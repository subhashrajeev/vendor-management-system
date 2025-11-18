import { Star, CheckCircle, XCircle } from 'lucide-react';
import { VendorReview } from '@/lib/types';
import { formatDate } from '@/lib/utils';

interface ReviewsListProps {
  reviews: VendorReview[];
}

export default function ReviewsList({ reviews }: ReviewsListProps) {
  if (reviews.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <Star className="w-12 h-12 mx-auto mb-4 text-gray-400" />
        <p>No reviews yet</p>
      </div>
    );
  }

  const avgRating = (
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
  ).toFixed(1);

  const avgQuality = reviews.filter(r => r.quality_rating).length > 0
    ? (
        reviews.reduce((sum, r) => sum + (r.quality_rating || 0), 0) /
        reviews.filter(r => r.quality_rating).length
      ).toFixed(1)
    : null;

  const avgDelivery = reviews.filter(r => r.delivery_rating).length > 0
    ? (
        reviews.reduce((sum, r) => sum + (r.delivery_rating || 0), 0) /
        reviews.filter(r => r.delivery_rating).length
      ).toFixed(1)
    : null;

  const onTimePercentage = reviews.filter(r => r.on_time !== null).length > 0
    ? Math.round(
        (reviews.filter(r => r.on_time === true).length /
          reviews.filter(r => r.on_time !== null).length) *
          100
      )
    : null;

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-1">
            <Star className="w-5 h-5 text-yellow-600 fill-current" />
            <span className="text-2xl font-bold text-gray-900">{avgRating}</span>
          </div>
          <p className="text-sm text-gray-600">Average Rating</p>
        </div>

        {avgQuality && (
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl font-bold text-gray-900">{avgQuality}</span>
            </div>
            <p className="text-sm text-gray-600">Quality Rating</p>
          </div>
        )}

        {avgDelivery && (
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl font-bold text-gray-900">{avgDelivery}</span>
            </div>
            <p className="text-sm text-gray-600">Delivery Rating</p>
          </div>
        )}

        {onTimePercentage !== null && (
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl font-bold text-gray-900">
                {onTimePercentage}%
              </span>
            </div>
            <p className="text-sm text-gray-600">On-Time Delivery</p>
          </div>
        )}
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="border border-gray-200 rounded-lg p-4"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-4 h-4 ${
                        star <= review.rating
                          ? 'text-yellow-600 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                {review.on_time !== null && (
                  review.on_time ? (
                    <span className="inline-flex items-center gap-1 text-green-600 text-sm">
                      <CheckCircle className="w-4 h-4" />
                      On Time
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-red-600 text-sm">
                      <XCircle className="w-4 h-4" />
                      Delayed
                    </span>
                  )
                )}
              </div>
              <span className="text-sm text-gray-500">
                {formatDate(review.created_at)}
              </span>
            </div>

            {(review.quality_rating || review.delivery_rating) && (
              <div className="flex items-center gap-4 mb-2 text-sm">
                {review.quality_rating && (
                  <span className="text-gray-600">
                    Quality: {review.quality_rating}/5
                  </span>
                )}
                {review.delivery_rating && (
                  <span className="text-gray-600">
                    Delivery: {review.delivery_rating}/5
                  </span>
                )}
              </div>
            )}

            {review.notes && (
              <p className="text-gray-700">{review.notes}</p>
            )}

            {review.created_by && (
              <p className="mt-2 text-xs text-gray-500">
                By {review.created_by}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
