import React from "react";
import { Clock } from "lucide-react";

export default function ActivityList({ activities }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-800">Aktivitas Terkini</h2>
        <Clock size={20} className="text-gray-400" />
      </div>
      <div className="space-y-3">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="flex-1">
              <p className="font-semibold text-gray-800 text-sm">
                {activity.driver}
              </p>
              <p className="text-xs text-gray-500">{activity.vehicle}</p>
            </div>
            <div className="text-right">
              <span
                className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${
                  activity.status === "Dalam Perjalanan"
                    ? "bg-blue-100 text-blue-700"
                    : activity.status === "Selesai"
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {activity.status}
              </span>
              <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
