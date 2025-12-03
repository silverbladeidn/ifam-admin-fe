import React, { useState } from "react";
import { Outlet, NavLink, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  Truck,
  Home,
  Package,
  Wallet,
  BarChart3,
  Database,
  Wrench,
  ShieldCheck,
  Settings,
  ChevronDown,
  ChevronRight,
  Briefcase,
  Activity,
  Cog,
} from "lucide-react";
import Header from "./Header";
import Footer from "../../components/admin/Footer";

export default function Sidebar() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [openDropdowns, setOpenDropdowns] = useState({});
  const location = useLocation();

  const menuItems = [
    {
      id: "dashboard",
      name: "Beranda",
      icon: Home,
      path: "/",
      type: "single",
    },
    {
      id: "management",
      name: "Pengelolaan",
      icon: Briefcase,
      type: "dropdown",
      children: [
        {
          id: "fleet",
          name: "Pengelolaan Armada",
          icon: Truck,
          path: "/fleet-management",
        },
        {
          id: "asset",
          name: "Pengelolaan Aset",
          icon: Package,
          path: "/asset-management",
        },
      ],
    },
    {
      id: "operations",
      name: "Operasi",
      icon: Activity,
      type: "dropdown",
      children: [
        {
          id: "cost",
          name: "Pengelolaan Biaya",
          icon: Wallet,
          path: "/dashboard/cost",
        },
        {
          id: "maintenance",
          name: "Pemeliharaan & Servis",
          icon: Wrench,
          path: "/dashboard/maintenance",
        },
        {
          id: "compliance",
          name: "Keamanan & Kepatuhan",
          icon: ShieldCheck,
          path: "/dashboard/compliance",
        },
      ],
    },
    {
      id: "analytics",
      name: "Analytics",
      icon: BarChart3,
      type: "dropdown",
      children: [
        {
          id: "performance",
          name: "Kinerja Armada",
          icon: BarChart3,
          path: "/dashboard/performance",
        },
        {
          id: "integration",
          name: "Integrasi Data",
          icon: Database,
          path: "/dashboard/integration",
        },
      ],
    },
    {
      id: "system",
      name: "System",
      icon: Cog,
      type: "dropdown",
      children: [
        {
          id: "settings",
          name: "Pengaturan",
          icon: Settings,
          path: "/dashboard/settings",
        },
      ],
    },
  ];

  const toggleDropdown = (id) => {
    setOpenDropdowns((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const renderMenuItem = (item) => {
    const Icon = item.icon;
    const isOpen = openDropdowns[item.id];

    if (item.type === "single") {
      const isActive = location.pathname === item.path;
      return (
        <NavLink
          key={item.id}
          to={item.path}
          className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-all ${
            isActive
              ? "bg-blue-600 text-white shadow-lg hover:bg-blue-700 hover:text-white"
              : "text-white hover:bg-blue-700 hover:text-white"
          }`}
          title={!sidebarOpen ? item.name : undefined}
        >
          <Icon size={20} className="shrink-0" />
          {sidebarOpen && <span className="text-sm">{item.name}</span>}
        </NavLink>
      );
    }

    if (item.type === "dropdown") {
      const hasActiveChild = item.children?.some(
        (child) => location.pathname === child.path
      );

      return (
        <div key={item.id}>
          <button
            onClick={() => toggleDropdown(item.id)}
            className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
              hasActiveChild
                ? "bg-blue-600 text-white shadow-lg hover:bg-blue-700"
                : "text-white hover:bg-blue-700 hover:text-white"
            }`}
            title={!sidebarOpen ? item.name : undefined}
          >
            <div className="flex items-center space-x-3">
              <Icon size={20} className="shrink-0" />
              {sidebarOpen && <span className="text-sm">{item.name}</span>}
            </div>
            {sidebarOpen && (
              <div className="shrink-0">
                {isOpen ? (
                  <ChevronDown size={16} />
                ) : (
                  <ChevronRight size={16} />
                )}
              </div>
            )}
          </button>

          {/* Submenu */}
          {sidebarOpen && isOpen && (
            <div className="ml-4 mt-1 space-y-1">
              {item.children?.map((child) => {
                const ChildIcon = child.icon;
                const isActive = location.pathname === child.path;

                return (
                  <NavLink
                    key={child.id}
                    to={child.path}
                    className={`flex items-center space-x-3 p-2 pl-3 rounded-lg transition-all text-sm ${
                      isActive
                        ? "bg-blue-600 text-white shadow-md hover:bg-blue-700 hover:text-white"
                        : "text-blue-100 hover:bg-blue-700 hover:text-white"
                    }`}
                  >
                    <ChildIcon size={16} className="shrink-0" />
                    <span>{child.name}</span>
                  </NavLink>
                );
              })}
            </div>
          )}
        </div>
      );
    }
  };

  return (
    <div className="bg-gray-50 grid grid-cols-[auto_1fr] h-screen">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-blue-800 text-white transition-all duration-300 flex flex-col shrink-0`}
      >
        {/* Header dengan Logo */}
        <div className="p-4 flex items-center justify-between border-b border-blue-700/50">
          {sidebarOpen ? (
            <>
              <div className="flex items-center justify-center w-full space-x-2">
                <Truck className="w-8 h-8" />
                <span className="font-bold text-xl leading-none">IFAM</span>
              </div>

              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 hover:bg-blue-700 rounded-lg transition-colors hover:text-white"
              >
                <X size={20} />
              </button>
            </>
          ) : (
            <button
              onClick={() => setSidebarOpen(true)}
              className="mx-auto p-2 hover:bg-blue-700 rounded-lg transition-colors hover:text-white"
            >
              <Menu size={20} />
            </button>
          )}
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => renderMenuItem(item))}
        </nav>

        {/* Footer */}
        {sidebarOpen && (
          <div className="p-4 border-t border-blue-700/50">
            <div className="bg-blue-700/50 rounded-lg p-3">
              <p className="text-sm font-semibold">Versi Beta</p>
              <p className="text-xs text-blue-200 mt-1">© 2025 IFAM</p>
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <div className="flex flex-col min-h-screen">
        <Header sidebarOpen={sidebarOpen} />
        <main className="flex-1 bg-gray-50 p-6 overflow-auto">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
