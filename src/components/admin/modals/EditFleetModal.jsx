import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

const EditFleetModal = ({
  isOpen,
  onClose,
  fleetData,
  tipeOptions,
  onSuccess,
}) => {
  const [formData, setFormData] = useState({
    nama: "",
    plat: "",
    tipeId: "",
    driver: "",
    status: "Idle",
    lokasi: "",
    kapasitasBBM: "",
    lastService: "",
    image: "",
  });

  const [loading, setLoading] = useState(false);

  // Populate form when fleetData changes
  useEffect(() => {
    if (fleetData) {
      setFormData({
        nama: fleetData.nama || "",
        plat: fleetData.plat || "",
        tipeId: fleetData.tipe?.id || "",
        driver: fleetData.driver || "",
        status: fleetData.status || "Idle",
        lokasi: fleetData.lokasi || "",
        kapasitasBBM: fleetData.kapasitasBBM || "",
        lastService: fleetData.lastService
          ? new Date(fleetData.lastService).toISOString().split("T")[0]
          : "",
        image: fleetData.image || "",
      });
    }
  }, [fleetData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        `http://localhost:8081/api/fleets/${fleetData.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        alert("Kendaraan berhasil diperbarui!");
        onSuccess();
        onClose();
      } else {
        alert("Gagal memperbarui kendaraan!");
      }
    } catch (err) {
      console.error("Error updating fleet:", err);
      alert("Terjadi kesalahan saat memperbarui!");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !fleetData) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">Edit Kendaraan</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-2 gap-4">
            {/* Nama Kendaraan */}
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nama Kendaraan <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="nama"
                value={formData.nama}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none autofill:bg-white autofill:text-gray-900"
                placeholder="Contoh: Toyota Avanza 2020"
              />
            </div>

            {/* Plat Nomor */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Plat Nomor <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="plat"
                value={formData.plat}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none autofill:bg-white autofill:text-gray-900"
                placeholder="Contoh: B 1234 XYZ"
              />
            </div>

            {/* Jenis Kendaraan */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Jenis Kendaraan <span className="text-red-500">*</span>
              </label>
              <select
                name="tipeId"
                value={formData.tipeId}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none autofill:bg-white autofill:text-gray-900"
              >
                <option value="">Pilih Jenis</option>
                {tipeOptions.map((tipe) => (
                  <option key={tipe.id} value={tipe.id}>
                    {tipe.nama}
                  </option>
                ))}
              </select>
            </div>

            {/* Driver */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Driver
              </label>
              <input
                type="text"
                name="driver"
                value={formData.driver}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none autofill:bg-white autofill:text-gray-900"
                placeholder="Nama Driver"
              />
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status <span className="text-red-500">*</span>
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none autofill:bg-white autofill:text-gray-900"
              >
                <option value="Aktif">Aktif</option>
                <option value="Maintenance">Maintenance</option>
                <option value="Idle">Idle</option>
              </select>
            </div>

            {/* Lokasi */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Lokasi
              </label>
              <input
                type="text"
                name="lokasi"
                value={formData.lokasi}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none autofill:bg-white autofill:text-gray-900"
                placeholder="Lokasi Kendaraan"
              />
            </div>

            {/* Kapasitas BBM */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Kapasitas BBM (km/l)
              </label>
              <input
                type="number"
                name="kapasitasBBM"
                value={formData.kapasitasBBM}
                onChange={handleChange}
                step="0.1"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none autofill:bg-white autofill:text-gray-900"
                placeholder="Contoh: 12.5"
              />
            </div>

            {/* Servis Terakhir */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Servis Terakhir
              </label>
              <input
                type="date"
                name="lastService"
                value={formData.lastService}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none autofill:bg-white autofill:text-gray-900"
              />
            </div>

            {/* Image URL */}
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                URL Gambar
              </label>
              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none autofill:bg-white autofill:text-gray-900"
                placeholder="https://example.com/image.jpg"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-red-500 border border-gray-300 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Memperbarui..." : "Update"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditFleetModal;
