/**
 * Type definitions for Gappy Mall Analytics Dashboard
 * 商業施設向けGappyアナリティクスダッシュボードの型定義
 */

// A single QR scan event inside the facility
// 施設内でのQRスキャンイベント
export type QrScanEvent = {
  id: string;
  occurredAt: string; // ISO timestamp
  date: string; // "YYYY-MM-DD"
  hour: number; // 0–23

  mallId: string; // e.g. "shibuya_mall_001"
  floor: string; // e.g. "B1", "1F", "2F"
  zone: string; // e.g. "Food Court", "Fashion Wing", "Cinema Area"
  qrLocationId: string; // ID for specific stand/poster

  deviceType: string; // "iOS", "Android", "Other"
  sourceLanguage: string; // "en", "ja", "ko", etc.
};

// A "gap session" that starts from a QR scan and represents a micro-planning session
// QRスキャンから始まる「Gap-time セッション」（短時間プランニングセッション）
export type GapSession = {
  id: string;
  startedAt: string;
  date: string;
  hour: number;

  mallId: string;
  floor: string;
  zone: string;
  qrLocationId: string;

  sessionDurationMinutes: number; // how long user browses Gappy
  gapMinutesPlanned: number; // planned gap-time to fill (e.g. 30/60)
  activitiesViewed: number;
  activitiesSaved: number;
};

// An activity booking that originated from the facility
// 施設から発生したアクティビティ予約
export type ActivityBooking = {
  id: string;
  createdAt: string;
  date: string;
  hour: number;

  mallId: string;
  floor: string; // floor / zone where QR was scanned
  zone: string;
  qrLocationId: string;

  activityId: string;
  activityName: string;
  activityCategory: string; // "Food", "Beauty", "Entertainment", etc.
  priceYen: number;
};

// Dashboard filter state
// ダッシュボードフィルター状態
export type DashboardFilters = {
  dateFrom: string | null; // "YYYY-MM-DD"
  dateTo: string | null;
  floor: string; // "ALL" or specific floor
  zone: string; // "ALL" or specific zone
};

// KPI summary metrics
// KPIサマリー指標
export type MallKpis = {
  totalQrScans: number;
  totalSessions: number;
  totalBookings: number;
  scanToSessionRate: number; // sessions / qrScans
  sessionToBookingRate: number; // bookings / sessions
};

// Hourly aggregation for QR scans
// QRスキャンの時間別集計
export type HourlyData = {
  hour: number;
  count: number;
};

// Conversion funnel step
// コンバージョンファネルのステップ
export type FunnelStep = {
  step: string;
  label: string;
  value: number;
};

// Gap time usage bucket
// Gap-time利用時間のバケット
export type GapTimeBucket = {
  bucket: string;
  count: number;
};

// Zone performance metrics
// ゾーン別パフォーマンス指標
export type ZonePerformance = {
  zone: string;
  qrScans: number;
  sessions: number;
  bookings: number;
  scanToSessionRate: number;
  sessionToBookingRate: number;
};

// Top activity data
// トップアクティビティデータ
export type TopActivity = {
  activityId: string;
  activityName: string;
  activityCategory: string;
  bookings: number;
  avgPriceYen: number;
  topFloor: string;
  topZone: string;
};
