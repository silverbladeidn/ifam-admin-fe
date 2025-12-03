import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

export default function StatCard({
  title,
  value,
  change,
  icon: Icon,
  color = "bg-blue-600",
  trend = "up", // "up" atau "down"
}) {
  // Gunakan fallback ke TrendingUp bila prop `icon` tidak dikirim
  const IconToRender = Icon || TrendingUp;

  // Tentukan icon dan warna trend
  const TrendIcon = trend === "up" ? TrendingUp : TrendingDown;
  const trendColor = trend === "up" ? "text-green-600" : "text-red-600";
  const trendBg = trend === "up" ? "bg-green-50" : "bg-red-50";

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg hover:border-blue-300 transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <div
          className={`${color} w-12 h-12 rounded-lg flex items-center justify-center text-white shadow-md`}
        >
          <IconToRender size={24} />
        </div>
        {change && (
          <span
            className={`flex items-center ${trendColor} text-sm font-semibold ${trendBg} px-2 py-1 rounded-lg`}
          >
            <TrendIcon size={16} className="mr-1" />
            {change}
          </span>
        )}
      </div>
      <p className="text-gray-500 text-sm mb-1 font-medium">{title}</p>
      <p className="text-3xl font-bold text-gray-900">{value}</p>
    </div>
  );
}
