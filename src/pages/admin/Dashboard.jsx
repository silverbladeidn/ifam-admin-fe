import React from "react";

import { Truck, Users, MapPin, TrendingUp } from "lucide-react";
import StatCards from "../../components/admin/StatCard";
import ActivityList from "../../components/admin/ActivityList";
import ChartBar from "../../components/admin/Chart";
import Footer from "../../components/admin/Footer";

export default function Dashboard() {
  const stats = [
    {
      title: "Armada Aktif",
      value: "2,3K+",
      change: "+12%",
      icon: Truck,
      color: "bg-blue-600",
      trend: "up",
    },
    {
      title: "Efisiensi",
      value: "98%",
      change: "+5%",
      icon: TrendingUp,
      color: "bg-green-600",
      trend: "up",
    },
    {
      title: "Klien Besar",
      value: "50+",
      change: "+8",
      icon: Users,
      color: "bg-purple-600",
      trend: "up",
    },
    {
      title: "Lokasi",
      value: "3,2K+",
      change: "+15%",
      icon: MapPin,
      color: "bg-orange-600",
      trend: "up",
    },
  ];

  const recentActivities = [
    {
      id: 1,
      driver: "Budi Santoso",
      vehicle: "B 1234 XYZ",
      status: "Dalam Perjalanan",
      time: "10 menit lalu",
    },
    {
      id: 2,
      driver: "Andi Wijaya",
      vehicle: "B 5678 ABC",
      status: "Selesai",
      time: "25 menit lalu",
    },
    {
      id: 3,
      driver: "Siti Nurhaliza",
      vehicle: "B 9012 DEF",
      status: "Dalam Perjalanan",
      time: "1 jam lalu",
    },
    {
      id: 4,
      driver: "Rudi Hartono",
      vehicle: "B 3456 GHI",
      status: "Menunggu",
      time: "2 jam lalu",
    },
  ];

  const chartData = [65, 78, 90, 81, 56, 85, 75, 68, 80, 95, 100, 110];
  const chartLabels = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "Mei",
    "Jun",
    "Jul",
    "Ags",
    "Sep",
    "Okt",
    "Nov",
    "Des",
  ];

  return (
    <main className="flex-1 bg-white overflow-y-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-600 mt-1">
          Selamat datang di IFAM! Berikut ringkasan aktivitas hari ini.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {stats.map((stat, index) => (
          <StatCards
            key={index}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            icon={stat.icon}
            color={stat.color}
          />
        ))}
      </div>

      {/* Recent Activities & Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ActivityList activities={recentActivities} />
        <ChartBar data={chartData} labels={chartLabels} />
      </div>
    </main>
  );
}
