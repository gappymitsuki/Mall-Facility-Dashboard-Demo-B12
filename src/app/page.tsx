/**
 * Main Dashboard Page
 * Gappy Mall Analytics Dashboard - Entry point
 * 商業施設向けGappyアナリティクスダッシュボード - メインページ
 */

"use client";

import { useState, useMemo } from "react";
import {
  QR_SCANS,
  GAP_SESSIONS,
  ACTIVITY_BOOKINGS,
  AVAILABLE_FLOORS,
  AVAILABLE_ZONES,
} from "@/lib/sampleData";
import {
  computeMallKpis,
  aggregateQrScansByHour,
  buildConversionFunnel,
  aggregateGapTimeDistribution,
  aggregateZonePerformance,
  getTopActivitiesForMall,
  getDateRangeFromData,
} from "@/lib/aggregations";
import type { DashboardFilters } from "@/lib/types";
import { FiltersBar } from "@/components/dashboard/FiltersBar";
import { KpiCards } from "@/components/dashboard/KpiCards";
import { QrScansTrendChart } from "@/components/dashboard/QrScansTrendChart";
import { FunnelConversionChart } from "@/components/dashboard/FunnelConversionChart";
import { GapUsageDistributionChart } from "@/components/dashboard/GapUsageDistributionChart";
import { ZonePerformanceChart } from "@/components/dashboard/ZonePerformanceChart";
import { TopActivitiesTable } from "@/components/dashboard/TopActivitiesTable";
import { BarChart3 } from "lucide-react";

export default function DashboardPage() {
  // Initialize filters with default values
  const [filters, setFilters] = useState<DashboardFilters>({
    dateFrom: null,
    dateTo: null,
    floor: "ALL",
    zone: "ALL",
  });

  // Get date range from data for display
  const dateRange = useMemo(() => getDateRangeFromData(QR_SCANS), []);

  // Compute all aggregations using useMemo for performance
  const kpis = useMemo(
    () => computeMallKpis(QR_SCANS, GAP_SESSIONS, ACTIVITY_BOOKINGS, filters),
    [filters]
  );

  const hourlyScans = useMemo(
    () => aggregateQrScansByHour(QR_SCANS, filters),
    [filters]
  );

  const funnelData = useMemo(
    () => buildConversionFunnel(QR_SCANS, GAP_SESSIONS, ACTIVITY_BOOKINGS, filters),
    [filters]
  );

  const gapTimeDistribution = useMemo(
    () => aggregateGapTimeDistribution(GAP_SESSIONS, filters),
    [filters]
  );

  const zonePerformance = useMemo(
    () => aggregateZonePerformance(QR_SCANS, GAP_SESSIONS, ACTIVITY_BOOKINGS, filters),
    [filters]
  );

  const topActivities = useMemo(
    () => getTopActivitiesForMall(ACTIVITY_BOOKINGS, filters, 10),
    [filters]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-[1600px] mx-auto px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <BarChart3 className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Gappy Mall Analytics Dashboard
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Gap-time & QR Conversion Demo for Commercial Facilities
                <span className="mx-2">•</span>
                商業施設向けGap-time＆QRコンバージョンデモ
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1600px] mx-auto px-6 py-6">
        {/* Subtitle and Date Range Info */}
        <div className="mb-6">
          <p className="text-gray-700 mb-2">
            See how QR entry points inside your facility drive gap-time usage and activity bookings.
          </p>
          <p className="text-sm text-gray-600">
            館内に設置したQRから、Gap-time利用とアクティビティ予約がどのように生まれているかを可視化するデモです。
          </p>
          {dateRange && (
            <p className="text-xs text-gray-500 mt-2">
              Sample data range: {dateRange.minDate} to {dateRange.maxDate}
            </p>
          )}
        </div>

        {/* Filters */}
        <FiltersBar
          filters={filters}
          availableFloors={AVAILABLE_FLOORS}
          availableZones={AVAILABLE_ZONES}
          onChange={setFilters}
        />

        {/* KPI Cards */}
        <KpiCards kpis={kpis} />

        {/* Charts Grid - Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <QrScansTrendChart data={hourlyScans} />
          <FunnelConversionChart data={funnelData} />
        </div>

        {/* Charts Grid - Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <GapUsageDistributionChart data={gapTimeDistribution} />
          <ZonePerformanceChart data={zonePerformance} />
        </div>

        {/* Top Activities Table - Row 3 */}
        <TopActivitiesTable data={topActivities} />

        {/* Footer Info */}
        <div className="mt-8 pt-6 border-t border-gray-200 text-center text-sm text-gray-600">
          <p>
            This is a demo dashboard with synthetic data.
            Contact Gappy to integrate with your facility's actual data.
          </p>
          <p className="text-xs mt-1">
            これはサンプルデータを使用したデモダッシュボードです。
            実際の施設データとの連携についてはGappyまでお問い合わせください。
          </p>
        </div>
      </main>
    </div>
  );
}
