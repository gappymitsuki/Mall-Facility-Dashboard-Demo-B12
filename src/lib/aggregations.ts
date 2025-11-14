/**
 * Aggregation and metrics computation for Gappy Mall Analytics Dashboard
 * 商業施設向けGappyアナリティクスダッシュボードの集計・指標計算
 *
 * This module provides pure functions to aggregate and compute metrics from raw data.
 * All functions handle filtering and gracefully handle edge cases (empty data, division by zero).
 *
 * このモジュールは、生データから集計・指標を計算する純粋関数を提供します。
 * すべての関数はフィルタリングを処理し、エッジケース（空データ、ゼロ除算）を適切に処理します。
 */

import type {
  QrScanEvent,
  GapSession,
  ActivityBooking,
  DashboardFilters,
  MallKpis,
  HourlyData,
  FunnelStep,
  GapTimeBucket,
  ZonePerformance,
  TopActivity,
} from "./types";

/**
 * Apply filters to data arrays
 * データ配列にフィルターを適用
 */
function applyFiltersToScans(scans: QrScanEvent[], filters: DashboardFilters): QrScanEvent[] {
  return scans.filter((scan) => {
    if (filters.dateFrom && scan.date < filters.dateFrom) return false;
    if (filters.dateTo && scan.date > filters.dateTo) return false;
    if (filters.floor !== "ALL" && scan.floor !== filters.floor) return false;
    if (filters.zone !== "ALL" && scan.zone !== filters.zone) return false;
    return true;
  });
}

function applyFiltersToSessions(sessions: GapSession[], filters: DashboardFilters): GapSession[] {
  return sessions.filter((session) => {
    if (filters.dateFrom && session.date < filters.dateFrom) return false;
    if (filters.dateTo && session.date > filters.dateTo) return false;
    if (filters.floor !== "ALL" && session.floor !== filters.floor) return false;
    if (filters.zone !== "ALL" && session.zone !== filters.zone) return false;
    return true;
  });
}

function applyFiltersToBookings(bookings: ActivityBooking[], filters: DashboardFilters): ActivityBooking[] {
  return bookings.filter((booking) => {
    if (filters.dateFrom && booking.date < filters.dateFrom) return false;
    if (filters.dateTo && booking.date > filters.dateTo) return false;
    if (filters.floor !== "ALL" && booking.floor !== filters.floor) return false;
    if (filters.zone !== "ALL" && booking.zone !== filters.zone) return false;
    return true;
  });
}

/**
 * Compute overall KPI summary metrics
 * 全体のKPIサマリー指標を計算
 */
export function computeMallKpis(
  qrScans: QrScanEvent[],
  sessions: GapSession[],
  bookings: ActivityBooking[],
  filters: DashboardFilters
): MallKpis {
  const filteredScans = applyFiltersToScans(qrScans, filters);
  const filteredSessions = applyFiltersToSessions(sessions, filters);
  const filteredBookings = applyFiltersToBookings(bookings, filters);

  const totalQrScans = filteredScans.length;
  const totalSessions = filteredSessions.length;
  const totalBookings = filteredBookings.length;

  // Avoid division by zero
  const scanToSessionRate = totalQrScans > 0 ? totalSessions / totalQrScans : 0;
  const sessionToBookingRate = totalSessions > 0 ? totalBookings / totalSessions : 0;

  return {
    totalQrScans,
    totalSessions,
    totalBookings,
    scanToSessionRate,
    sessionToBookingRate,
  };
}

/**
 * Aggregate QR scans by hour of day
 * 時間帯別にQRスキャンを集計
 */
export function aggregateQrScansByHour(
  qrScans: QrScanEvent[],
  filters: DashboardFilters
): HourlyData[] {
  const filteredScans = applyFiltersToScans(qrScans, filters);

  const hourCounts: Record<number, number> = {};

  filteredScans.forEach((scan) => {
    hourCounts[scan.hour] = (hourCounts[scan.hour] || 0) + 1;
  });

  // Create array with all hours (10-22 for mall hours)
  const result: HourlyData[] = [];
  for (let hour = 10; hour <= 22; hour++) {
    result.push({
      hour,
      count: hourCounts[hour] || 0,
    });
  }

  return result;
}

/**
 * Build conversion funnel data
 * コンバージョンファネルデータを構築
 */
export function buildConversionFunnel(
  qrScans: QrScanEvent[],
  sessions: GapSession[],
  bookings: ActivityBooking[],
  filters: DashboardFilters
): FunnelStep[] {
  const filteredScans = applyFiltersToScans(qrScans, filters);
  const filteredSessions = applyFiltersToSessions(sessions, filters);
  const filteredBookings = applyFiltersToBookings(bookings, filters);

  return [
    {
      step: "QR_SCANS",
      label: "QR Scans / QRスキャン",
      value: filteredScans.length,
    },
    {
      step: "SESSIONS",
      label: "Gap Sessions / Gapセッション",
      value: filteredSessions.length,
    },
    {
      step: "BOOKINGS",
      label: "Bookings / 予約",
      value: filteredBookings.length,
    },
  ];
}

/**
 * Aggregate gap-time usage by time bucket
 * 時間バケット別にGap-time利用を集計
 */
export function aggregateGapTimeDistribution(
  sessions: GapSession[],
  filters: DashboardFilters
): GapTimeBucket[] {
  const filteredSessions = applyFiltersToSessions(sessions, filters);

  const buckets = {
    "< 20 min": 0,
    "20-40 min": 0,
    "40-60 min": 0,
    "> 60 min": 0,
  };

  filteredSessions.forEach((session) => {
    const minutes = session.gapMinutesPlanned;
    if (minutes < 20) {
      buckets["< 20 min"]++;
    } else if (minutes <= 40) {
      buckets["20-40 min"]++;
    } else if (minutes <= 60) {
      buckets["40-60 min"]++;
    } else {
      buckets["> 60 min"]++;
    }
  });

  return Object.entries(buckets).map(([bucket, count]) => ({
    bucket,
    count,
  }));
}

/**
 * Aggregate performance metrics by zone
 * ゾーン別にパフォーマンス指標を集計
 */
export function aggregateZonePerformance(
  qrScans: QrScanEvent[],
  sessions: GapSession[],
  bookings: ActivityBooking[],
  filters: DashboardFilters
): ZonePerformance[] {
  const filteredScans = applyFiltersToScans(qrScans, filters);
  const filteredSessions = applyFiltersToSessions(sessions, filters);
  const filteredBookings = applyFiltersToBookings(bookings, filters);

  // Get unique zones from the filtered data
  const zones = Array.from(new Set(filteredScans.map((s) => s.zone)));

  return zones.map((zone) => {
    const zoneScans = filteredScans.filter((s) => s.zone === zone).length;
    const zoneSessions = filteredSessions.filter((s) => s.zone === zone).length;
    const zoneBookings = filteredBookings.filter((b) => b.zone === zone).length;

    return {
      zone,
      qrScans: zoneScans,
      sessions: zoneSessions,
      bookings: zoneBookings,
      scanToSessionRate: zoneScans > 0 ? zoneSessions / zoneScans : 0,
      sessionToBookingRate: zoneSessions > 0 ? zoneBookings / zoneSessions : 0,
    };
  }).sort((a, b) => b.bookings - a.bookings); // Sort by bookings descending
}

/**
 * Get top activities by booking count
 * 予約数でトップアクティビティを取得
 */
export function getTopActivitiesForMall(
  bookings: ActivityBooking[],
  filters: DashboardFilters,
  limit: number = 10
): TopActivity[] {
  const filteredBookings = applyFiltersToBookings(bookings, filters);

  // Group by activity
  const activityMap: Record<
    string,
    {
      activityName: string;
      activityCategory: string;
      bookings: number;
      totalPrice: number;
      floors: Record<string, number>;
      zones: Record<string, number>;
    }
  > = {};

  filteredBookings.forEach((booking) => {
    if (!activityMap[booking.activityId]) {
      activityMap[booking.activityId] = {
        activityName: booking.activityName,
        activityCategory: booking.activityCategory,
        bookings: 0,
        totalPrice: 0,
        floors: {},
        zones: {},
      };
    }

    const activity = activityMap[booking.activityId];
    activity.bookings++;
    activity.totalPrice += booking.priceYen;
    activity.floors[booking.floor] = (activity.floors[booking.floor] || 0) + 1;
    activity.zones[booking.zone] = (activity.zones[booking.zone] || 0) + 1;
  });

  // Convert to array and compute top floor/zone
  const activities: TopActivity[] = Object.entries(activityMap).map(
    ([activityId, data]) => {
      // Find most common floor and zone
      const topFloor = Object.entries(data.floors).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";
      const topZone = Object.entries(data.zones).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";

      return {
        activityId,
        activityName: data.activityName,
        activityCategory: data.activityCategory,
        bookings: data.bookings,
        avgPriceYen: data.totalPrice / data.bookings,
        topFloor,
        topZone,
      };
    }
  );

  // Sort by bookings descending and take top N
  return activities.sort((a, b) => b.bookings - a.bookings).slice(0, limit);
}

/**
 * Helper: Get date range from data
 * ヘルパー: データから日付範囲を取得
 */
export function getDateRangeFromData(
  qrScans: QrScanEvent[]
): { minDate: string; maxDate: string } | null {
  if (qrScans.length === 0) return null;

  const dates = qrScans.map((s) => s.date).sort();
  return {
    minDate: dates[0],
    maxDate: dates[dates.length - 1],
  };
}
