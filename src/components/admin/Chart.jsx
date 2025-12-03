import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white px-3 py-2 rounded-lg shadow border text-sm">
        <p className="font-semibold text-gray-800">{label}</p>
        <p className="text-blue-600">Total Pengiriman: {payload[0].value}</p>
      </div>
    );
  }
  return null;
};

export default function Chart({ data, labels }) {
  // Gabungkan labels + data menjadi format Recharts
  const chartData = labels.map((label, i) => ({
    name: label,
    value: data[i],
  }));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-gray-800">Grafik Pengiriman</h2>
        <span className="text-sm text-gray-500">Tahun 2025</span>
      </div>

      {/* Chart */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" interval={0} tick={{ fontSize: 12 }} />
            <YAxis />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Footer Summary */}
      <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded"></div>
          <span className="text-sm text-gray-600">Pengiriman per Bulan</span>
        </div>
        <span className="text-sm font-semibold text-gray-700">
          {data.reduce((a, b) => a + b, 0)} Total
        </span>
      </div>
    </div>
  );
}
