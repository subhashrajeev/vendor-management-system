import { supabase } from '@/lib/supabase';
import { Bell, CheckCircle } from 'lucide-react';
import { formatDateTime } from '@/lib/utils';

export default async function NotificationsPage() {
  const { data: notifications } = await supabase
    .from('notifications')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
        <p className="mt-2 text-gray-600">
          System alerts and updates
        </p>
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-lg shadow divide-y">
        {notifications && notifications.length > 0 ? (
          notifications.map((notification) => (
            <div
              key={notification.id}
              className={`p-6 ${notification.is_read ? 'bg-white' : 'bg-blue-50'}`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-2 rounded-lg ${
                  notification.type === 'delayed_delivery'
                    ? 'bg-red-100'
                    : 'bg-blue-100'
                }`}>
                  <Bell className={`w-5 h-5 ${
                    notification.type === 'delayed_delivery'
                      ? 'text-red-600'
                      : 'text-blue-600'
                  }`} />
                </div>
                <div className="flex-1">
                  <p className="text-gray-900">{notification.message}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    {formatDateTime(notification.created_at)}
                  </p>
                </div>
                {!notification.is_read && (
                  <span className="flex-shrink-0 w-2 h-2 bg-blue-600 rounded-full"></span>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="p-12 text-center">
            <CheckCircle className="w-12 h-12 mx-auto mb-4 text-green-500" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              All caught up!
            </h3>
            <p className="text-gray-600">
              No new notifications at this time.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
