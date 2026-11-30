
import React, { useEffect, useState } from "react";
import {
  FiPackage,
  FiRefreshCw,
  FiPlus,
  FiEdit,
  FiTrash2,
} from "react-icons/fi";

const API_URL = "https://doctor-council.onrender.com";

const PackageManagement = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchPackages = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/get-packages`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to fetch packages");
      }

      setPackages(result.data || []);
    } catch (err) {
      console.error("Fetch packages error:", err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Package Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage student counselling packages
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={fetchPackages}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            <FiRefreshCw />
            Refresh page
          </button>

          <button
            disabled
            title="Add form will be added in the next step"
            className="flex cursor-not-allowed items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white opacity-70"
          >
            <FiPlus />
            Add Package
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Packages</p>
            <FiPackage className="text-xl text-blue-600" />
          </div>
          <h2 className="mt-3 text-2xl font-bold text-gray-800">
            {packages.length}
          </h2>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Active Packages</p>
          <h2 className="mt-3 text-2xl font-bold text-green-600">
            {packages.filter((item) => item.status === "active").length}
          </h2>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Inactive Packages</p>
          <h2 className="mt-3 text-2xl font-bold text-red-600">
            {packages.filter((item) => item.status === "inactive").length}
          </h2>
        </div>
      </div>

      {/* Package Table */}
      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        <div className="border-b px-5 py-4">
          <h2 className="font-semibold text-gray-800">
            All Packages
          </h2>
        </div>

        {loading ? (
          <div className="py-12 text-center text-gray-500">
            Loading packages...
          </div>
        ) : error ? (
          <div className="px-5 py-10 text-center">
            <p className="text-red-600">{error}</p>
            <button
              onClick={fetchPackages}
              className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-sm text-white"
            >
              Try Again
            </button>
          </div>
        ) : packages.length === 0 ? (
          <div className="py-12 text-center text-gray-500">
            No packages found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Package</th>
                  <th className="px-5 py-4">Price</th>
                  <th className="px-5 py-4">Duration</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Created</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {packages.map((item) => (
                  <tr key={item._id} className="hover:bg-gray-50">

                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-800">
                        {item.name}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {item.description || "No description"}
                      </p>
                    </td>

                    <td className="px-5 py-4 font-semibold text-gray-700">
                      ₹{Number(item.price).toLocaleString("en-IN")}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {item.durationDays} Days
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          item.status === "active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-500">
                      {item.createdAt
                        ? new Date(item.createdAt).toLocaleDateString("en-IN")
                        : "-"}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          disabled
                          title="Edit will be added next"
                          className="rounded-lg bg-blue-50 p-2 text-blue-600 opacity-60"
                        >
                          <FiEdit />
                        </button>

                        <button
                          disabled
                          title="Delete will be added next"
                          className="rounded-lg bg-red-50 p-2 text-red-600 opacity-60"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};

export default PackageManagement;
