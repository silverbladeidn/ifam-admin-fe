import React from "react";
import { X } from "lucide-react";

const ViewFleetModal = ({ isOpen, onClose, fleetData }) => {
  if (!isOpen || !fleetData) return null;

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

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

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">Detail Kendaraan</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Image */}
          <div className="mb-6">
            <img
              src={
                fleetData.image ||
                "https://via.placeholder.com/400x300?text=No+Image"
              }
              alt={fleetData.nama}
              className="w-full h-64 object-cover rounded-lg"
              onError={(e) => {
                e.target.src =
                  "https://via.placeholder.com/400x300?text=No+Image";
              }}
            />
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-600">
                Nama Kendaraan
              </label>
              <p className="mt-1 text-gray-900">{fleetData.nama || "-"}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600">
                Plat Nomor
              </label>
              <p className="mt-1 text-gray-900">{fleetData.plat || "-"}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600">
                Jenis Kendaraan
              </label>
              <p className="mt-1 text-gray-900">
                {fleetData.tipe?.nama || "-"}
              </p>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600">
                Driver
              </label>
              <p className="mt-1 text-gray-900">{fleetData.driver || "-"}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600">
                Status
              </label>
              <div className="mt-1">
                <span
                  className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                    fleetData.status
                  )}`}
                >
                  {fleetData.status}
                </span>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600">
                Lokasi
              </label>
              <p className="mt-1 text-gray-900">{fleetData.lokasi || "-"}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600">
                Kapasitas BBM (km/l)
              </label>
              <p className="mt-1 text-gray-900">
                {fleetData.kapasitasBBM || "-"}
              </p>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600">
                Servis Terakhir
              </label>
              <p className="mt-1 text-gray-900">
                {formatDate(fleetData.lastService)}
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-4 py-2 border bg-red-600 border-gray-300 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewFleetModal;
