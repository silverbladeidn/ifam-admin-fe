import React, { useState, useEffect } from "react";
import {
  Search,
  Plus,
  Eye,
  Edit2,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import axios from "axios";

// Import Modals
import ViewFleetModal from "../../../../components/admin/modals/ViewFleetModal";
import AddFleetModal from "../../../../components/admin/modals/AddFleetModal";
import EditFleetModal from "../../../../components/admin/modals/EditFleetModal";

const Fleet = () => {
  const [fleetData, setFleetData] = useState([]);
  const [tipeOptions, setTipeOptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("Semua Status");
  const [typeFilter, setTypeFilter] = useState("Semua Jenis");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Modal States
  const [showViewModal, setShowViewModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedFleet, setSelectedFleet] = useState(null);

  // Fetch Fleet Data
  useEffect(() => {
    fetchFleetData();
    fetchTipeOptions();
  }, []);

  const fetchFleetData = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:8081/api/fleets");
      if (!response.ok) throw new Error("Failed to fetch fleet data");
      const data = await response.json();
      setFleetData(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error("Error fetching fleet data:", err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch Tipe Options
  const fetchTipeOptions = async () => {
    try {
      const response = await axios.get("http://localhost:8081/api/tipe");
      setTipeOptions(response.data);
    } catch (err) {
      console.error("Error fetching tipe options:", err);
    }
  };

  // Modal Handlers
  const handleView = (fleet) => {
    setSelectedFleet(fleet);
    setShowViewModal(true);
  };

  const handleEdit = (fleet) => {
    setSelectedFleet(fleet);
    setShowEditModal(true);
  };

  const handleAdd = () => {
    setShowAddModal(true);
  };

  const handleModalClose = () => {
    setShowViewModal(false);
    setShowAddModal(false);
    setShowEditModal(false);
    setSelectedFleet(null);
  };

  const handleSuccess = () => {
    fetchFleetData();
  };

  // Delete Fleet
  const handleDelete = async (id) => {
    if (!window.confirm("Apakah Anda yakin ingin menghapus kendaraan ini?")) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:8081/api/fleets/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        alert("Kendaraan berhasil dihapus!");
        fetchFleetData();
      } else {
        alert("Gagal menghapus kendaraan!");
      }
    } catch (err) {
      console.error("Error deleting fleet:", err);
      alert("Terjadi kesalahan saat menghapus!");
    }
  };

  // Filter data
  const filteredData = fleetData.filter((item) => {
    const matchSearch =
      item.nama?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.plat?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.driver?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchStatus =
      statusFilter === "Semua Status" || item.status === statusFilter;
    const matchType =
      typeFilter === "Semua Jenis" || item.tipe?.nama === typeFilter;
    return matchSearch && matchStatus && matchType;
  });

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

  if (loading) {
    return (
      <main className="flex-1 bg-white overflow-y-auto p-6">
        <div className="flex justify-center items-center h-64">
          <div className="text-gray-600">Loading...</div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex-1 bg-white overflow-y-auto p-6">
        <div className="flex justify-center items-center h-64">
          <div className="text-red-600">Error: {error}</div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-white overflow-y-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Manajemen Armada
            </h1>
            <p className="text-gray-600 mt-1">
              Kelola seluruh armada kendaraan perusahaan anda
            </p>
          </div>
          <button
            onClick={handleAdd}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Plus size={20} />
            Tambah Kendaraan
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
            <option value="Aktif">Aktif</option>
            <option value="Maintenance">Maintenance</option>
            <option value="Idle">Idle</option>
          </select>

          {/* Filter Type */}
          <select
            className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="Semua Jenis">Semua Jenis</option>
            {tipeOptions.map((tipe) => (
              <option key={tipe.id} value={tipe.nama}>
                {tipe.nama}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  No
                </th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Kendaraan
                </th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Jenis
                </th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Driver
                </th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {currentData.length === 0 ? (
                <tr>
                  <td
                    colSpan="9"
                    className="px-6 py-8 text-center text-gray-500"
                  >
                    Tidak ada data kendaraan
                  </td>
                </tr>
              ) : (
                currentData.map((item, index) => (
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
                          src={
                            item.image ||
                            "https://via.placeholder.com/100?text=No+Image"
                          }
                          alt={item.nama}
                          className="w-12 h-12 rounded-lg object-cover"
                          onError={(e) => {
                            e.target.src =
                              "https://via.placeholder.com/100?text=No+Image";
                          }}
                        />
                        <div>
                          <div className="font-medium text-sm text-gray-900">
                            {item.nama}
                          </div>
                          <div className="text-sm text-gray-500">
                            {item.plat}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-center text-gray-900">
                      {item.tipe?.nama || "-"}
                    </td>
                    <td className="px-6 py-4 text-sm text-center text-gray-900">
                      {item.driver || "-"}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                          item.status
                        )}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleView(item)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Lihat Detail"
                        >
                          <Eye size={18} />
                        </button>
                        <button
                          onClick={() => handleEdit(item)}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Hapus"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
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

      {/* Modals */}
      <ViewFleetModal
        isOpen={showViewModal}
        onClose={handleModalClose}
        fleetData={selectedFleet}
      />

      <AddFleetModal
        isOpen={showAddModal}
        onClose={handleModalClose}
        tipeOptions={tipeOptions}
        onSuccess={handleSuccess}
      />

      <EditFleetModal
        isOpen={showEditModal}
        onClose={handleModalClose}
        fleetData={selectedFleet}
        tipeOptions={tipeOptions}
        onSuccess={handleSuccess}
      />
    </main>
  );
};

export default Fleet;
