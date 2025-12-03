import React, { useState } from "react";
import {
  Search,
  Plus,
  Eye,
  Edit2,
  Trash2,
  Filter,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Footer from "../../../../components/admin/Footer";
import AddAssetModal from "../../../../components/admin/modals/AddAssetModal";

// Data dummy untuk demo
const dummyAssetData = [
  {
    id: 1,
    partCode: "BRK-001",
    name: "Brake Pad Set",
    category: "Rem",
    brand: "Bendix",
    stock: 25,
    unit: "set",
    pricePerUnit: 450000,
    warehouse: "Gudang A",
    minStock: 10,
    condition: "Baik",
    entryDate: "15 Nov 2024",
    supplier: "PT Auto Parts",
    notes: "Untuk truk besar",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=100&h=100&fit=crop",
  },
  {
    id: 2,
    partCode: "ENG-002",
    name: "Oil Filter",
    category: "Filter",
    brand: "Mann Filter",
    stock: 8,
    unit: "pcs",
    pricePerUnit: 125000,
    warehouse: "Gudang A",
    minStock: 15,
    condition: "Baik",
    entryDate: "10 Nov 2024",
    supplier: "CV Maju Jaya",
    notes: "Stok menipis",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=100&h=100&fit=crop",
  },
  {
    id: 3,
    partCode: "TIR-003",
    name: "Ban Michelin 205/70R15",
    category: "Ban",
    brand: "Michelin",
    stock: 40,
    unit: "pcs",
    pricePerUnit: 1250000,
    warehouse: "Gudang B",
    minStock: 20,
    condition: "Baik",
    entryDate: "20 Nov 2024",
    supplier: "PT Ban Sejahtera",
    notes: "Untuk mobil operasional",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=100&h=100&fit=crop",
  },
  {
    id: 4,
    partCode: "ENG-004",
    name: "Spark Plug NGK",
    category: "Mesin",
    brand: "NGK",
    stock: 0,
    unit: "pcs",
    pricePerUnit: 85000,
    warehouse: "Gudang A",
    minStock: 20,
    condition: "Baik",
    entryDate: "05 Nov 2024",
    supplier: "PT Auto Parts",
    notes: "Stok habis, perlu reorder",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=100&h=100&fit=crop",
  },
  {
    id: 5,
    partCode: "FLT-005",
    name: "Air Filter",
    category: "Filter",
    brand: "Sakura",
    stock: 18,
    unit: "pcs",
    pricePerUnit: 95000,
    warehouse: "Gudang A",
    minStock: 10,
    condition: "Baik",
    entryDate: "18 Nov 2024",
    supplier: "CV Maju Jaya",
    notes: "-",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=100&h=100&fit=crop",
  },
  {
    id: 6,
    partCode: "BRK-006",
    name: "Brake Fluid DOT 4",
    category: "Rem",
    brand: "Castrol",
    stock: 12,
    unit: "liter",
    pricePerUnit: 75000,
    warehouse: "Gudang A",
    minStock: 8,
    condition: "Baik",
    entryDate: "22 Nov 2024",
    supplier: "PT Auto Parts",
    notes: "Kemasan 1 liter",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=100&h=100&fit=crop",
  },
  {
    id: 7,
    partCode: "BDY-007",
    name: "Wiper Blade",
    category: "Body",
    brand: "Bosch",
    stock: 5,
    unit: "set",
    pricePerUnit: 150000,
    warehouse: "Gudang B",
    minStock: 10,
    condition: "Rusak",
    entryDate: "08 Nov 2024",
    supplier: "CV Maju Jaya",
    notes: "Perlu pengecekan",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=100&h=100&fit=crop",
  },
  {
    id: 8,
    partCode: "ENG-008",
    name: "Engine Oil 10W-40",
    category: "Mesin",
    brand: "Shell",
    stock: 50,
    unit: "liter",
    pricePerUnit: 85000,
    warehouse: "Gudang A",
    minStock: 30,
    condition: "Baik",
    entryDate: "12 Nov 2024",
    supplier: "PT Pelumas Indonesia",
    notes: "Kemasan 1 liter",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=100&h=100&fit=crop",
  },
];

const Asset = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("Semua Status");
  const [typeFilter, setTypeFilter] = useState("Semua Jenis");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Modal States
  const [showAddModal, setShowAddModal] = useState(false);

  // Filter data
  const filteredData = dummyAssetData.filter((item) => {
    const matchSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.plate.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.driver.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus =
      statusFilter === "Semua Status" || item.status === statusFilter;
    const matchType = typeFilter === "Semua Jenis" || item.type === typeFilter;
    return matchSearch && matchStatus && matchType;
  });

  const handleAdd = () => {
    setShowAddModal(true);
  };

  const handleModalClose = () => {
    setShowAddModal(false);
  };
  // Pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = filteredData.slice(startIndex, endIndex);

  // Status badge color
  const getStatusColor = (status) => {
    switch (status) {
      case "Aktif":
        return "bg-green-100 text-green-700";
      case "Maintenance":
        return "bg-yellow-100 text-yellow-700";
      case "Idle":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <main className="flex-1 bg-white overflow-y-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Manajemen Aset</h1>
            <p className="text-gray-600 mt-1">
              Kelola seluruh aset dan suku cadang kendaraan perusahaan anda
            </p>
          </div>
          <button
            onClick={handleAdd}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Plus size={20} />
            Tambah Suku Cadang
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Cari kendaraan, plat nomor, atau driver..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Filter Status */}
          <select
            className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="Semua Status">Semua Status</option>
            <option value="Baik">Baik</option>
            <option value="Rusak">Rusak</option>
          </select>

          {/* Filter Type */}
          <select
            className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="Semua Jenis">Semua Jenis</option>
            <option value="Truk">Truk</option>
            <option value="Mobil">Mobil</option>
            <option value="Motor">Motor</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-center text-xs font-semibold items-center text-gray-600 uppercase tracking-wider">
                  No
                </th>
                <th className="px-6 py-4 text-center text-xs font-semibold items-center text-gray-600 uppercase tracking-wider">
                  Suku Cadang
                </th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Jenis
                </th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Stok
                </th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Harga Satuan
                </th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-center text-xs font-semibold items-center text-gray-600 uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {currentData.map((item, index) => (
                <tr
                  key={item.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 text-sm text-center text-gray-900">
                    {startIndex + index + 1}
                  </td>
                  <td className="px-2 py-5">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div>
                        <div className="font-medium text-sm text-gray-900">
                          {item.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {item.partCode}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-center text-gray-900">
                    {item.category}
                  </td>
                  <td className="px-6 py-4 text-sm text-center text-gray-900">
                    {item.stock} {item.unit}
                  </td>
                  <td className="px-6 py-4 text-sm text-center text-gray-900">
                    {formatPrice(item.pricePerUnit)}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span
                      className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                        item.condition
                      )}`}
                    >
                      {item.condition}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Lihat Detail"
                      >
                        <Eye size={18} />
                      </button>
                      <button
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Hapus"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 bg-white border-t border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <span className="text-gray-700">Tampilkan</span>
            <select
              className="px-3 py-1 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-indigo-500 outline-none"
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
            <span className="text-gray-700">
              dari {filteredData.length} data
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-1">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    currentPage === i + 1
                      ? "bg-indigo-600 text-white"
                      : "border border-gray-300 hover:bg-gray-100"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(totalPages, prev + 1))
              }
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg border border-gray-300 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <AddAssetModal isOpen={showAddModal} onClose={handleModalClose} />
    </main>
  );
};

export default Asset;
