/**
 * FiltersBar Component
 * Dashboard filter controls for date range, floor, and zone selection
 * ダッシュボードフィルターコントロール（日付範囲、フロア、ゾーン選択）
 */

"use client";

import type { DashboardFilters } from "@/lib/types";

type FiltersBarProps = {
  filters: DashboardFilters;
  availableFloors: string[];
  availableZones: string[];
  onChange: (next: DashboardFilters) => void;
};

export function FiltersBar({
  filters,
  availableFloors,
  availableZones,
  onChange,
}: FiltersBarProps) {
  const handleDateRangeChange = (preset: string) => {
    const today = new Date("2024-01-20"); // Match sample data end date
    let dateFrom: string | null = null;
    let dateTo: string | null = null;

    switch (preset) {
      case "7d":
        dateFrom = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0];
        dateTo = today.toISOString().split("T")[0];
        break;
      case "30d":
        dateFrom = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0];
        dateTo = today.toISOString().split("T")[0];
        break;
      case "all":
        dateFrom = null;
        dateTo = null;
        break;
    }

    onChange({ ...filters, dateFrom, dateTo });
  };

  const handleReset = () => {
    onChange({
      dateFrom: null,
      dateTo: null,
      floor: "ALL",
      zone: "ALL",
    });
  };

  // Determine active date preset
  const getActiveDatePreset = (): string => {
    if (!filters.dateFrom && !filters.dateTo) return "all";
    const today = new Date("2024-01-20");
    const from = filters.dateFrom ? new Date(filters.dateFrom) : null;
    if (from) {
      const diffDays = Math.floor(
        (today.getTime() - from.getTime()) / (24 * 60 * 60 * 1000)
      );
      if (diffDays <= 7) return "7d";
      if (diffDays <= 30) return "30d";
    }
    return "";
  };

  const activeDatePreset = getActiveDatePreset();

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
      <div className="flex flex-wrap items-center gap-4">
        {/* Date Range Presets */}
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date Range / 期間
          </label>
          <div className="flex gap-2">
            <button
              onClick={() => handleDateRangeChange("7d")}
              className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
                activeDatePreset === "7d"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Last 7 days
            </button>
            <button
              onClick={() => handleDateRangeChange("30d")}
              className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
                activeDatePreset === "30d"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Last 30 days
            </button>
            <button
              onClick={() => handleDateRangeChange("all")}
              className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
                activeDatePreset === "all"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              All data
            </button>
          </div>
        </div>

        {/* Floor Filter */}
        <div className="flex-1 min-w-[150px]">
          <label
            htmlFor="floor-select"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Floor / フロア
          </label>
          <select
            id="floor-select"
            value={filters.floor}
            onChange={(e) => onChange({ ...filters, floor: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="ALL">All floors / すべて</option>
            {availableFloors.map((floor) => (
              <option key={floor} value={floor}>
                {floor}
              </option>
            ))}
          </select>
        </div>

        {/* Zone Filter */}
        <div className="flex-1 min-w-[150px]">
          <label
            htmlFor="zone-select"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Zone / ゾーン
          </label>
          <select
            id="zone-select"
            value={filters.zone}
            onChange={(e) => onChange({ ...filters, zone: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="ALL">All zones / すべて</option>
            {availableZones.map((zone) => (
              <option key={zone} value={zone}>
                {zone}
              </option>
            ))}
          </select>
        </div>

        {/* Reset Button */}
        <div className="flex items-end">
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-300 transition-colors"
          >
            Reset / リセット
          </button>
        </div>
      </div>

      {/* Active Filters Display */}
      {(filters.dateFrom || filters.floor !== "ALL" || filters.zone !== "ALL") && (
        <div className="mt-3 text-xs text-gray-600">
          Active filters:{" "}
          {filters.dateFrom && `Date: ${filters.dateFrom} to ${filters.dateTo || "now"} `}
          {filters.floor !== "ALL" && `Floor: ${filters.floor} `}
          {filters.zone !== "ALL" && `Zone: ${filters.zone}`}
        </div>
      )}
    </div>
  );
}
