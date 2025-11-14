/**
 * Sample data generation for Gappy Mall Analytics Dashboard
 * 商業施設向けGappyアナリティクスダッシュボードのサンプルデータ生成
 *
 * This module generates synthetic but realistic data for:
 * - QR scan events at various locations in the mall
 * - Gap-time planning sessions initiated from QR scans
 * - Activity bookings resulting from gap sessions
 *
 * このモジュールは、以下のための現実的なサンプルデータを生成します：
 * - 館内各所でのQRスキャンイベント
 * - QRスキャンから始まるGap-timeプランニングセッション
 * - Gapセッションから生まれるアクティビティ予約
 */

import type { QrScanEvent, GapSession, ActivityBooking } from "./types";

// Constants for data generation
// データ生成用の定数
const MALL_ID = "shibuya_mall_001";
const FLOORS = ["B1", "1F", "2F", "3F"];
const ZONES = ["Food Court", "Fashion Zone", "Cinema Area", "Entrance"];
const DEVICE_TYPES = ["iOS", "Android", "Other"];
const LANGUAGES = ["en", "ja", "ko", "zh"];

// Sample activities with their typical locations
// サンプルアクティビティとその典型的な場所
const ACTIVITIES = [
  { id: "act_001", name: "Café Time at Starbucks", category: "Food", price: 800, floor: "1F", zone: "Food Court" },
  { id: "act_002", name: "Quick Massage (15min)", category: "Wellness", price: 2000, floor: "2F", zone: "Fashion Zone" },
  { id: "act_003", name: "Nail Quick Service", category: "Beauty", price: 3500, floor: "2F", zone: "Fashion Zone" },
  { id: "act_004", name: "Movie Ticket", category: "Entertainment", price: 1900, floor: "3F", zone: "Cinema Area" },
  { id: "act_005", name: "Ramen Bowl", category: "Food", price: 1200, floor: "B1", zone: "Food Court" },
  { id: "act_006", name: "Book Browse & Coffee", category: "Leisure", price: 1500, floor: "2F", zone: "Fashion Zone" },
  { id: "act_007", name: "Arcade Gaming (30min)", category: "Entertainment", price: 1000, floor: "3F", zone: "Cinema Area" },
  { id: "act_008", name: "Fresh Juice Bar", category: "Food", price: 650, floor: "1F", zone: "Food Court" },
  { id: "act_009", name: "Quick Haircut", category: "Beauty", price: 4000, floor: "2F", zone: "Fashion Zone" },
  { id: "act_010", name: "Takoyaki Stand", category: "Food", price: 500, floor: "B1", zone: "Food Court" },
  { id: "act_011", name: "Photo Booth", category: "Entertainment", price: 800, floor: "1F", zone: "Entrance" },
  { id: "act_012", name: "Dessert & Tea", category: "Food", price: 1100, floor: "2F", zone: "Food Court" },
];

// Helper: Simple seeded random number generator
// ヘルパー: シード付き乱数生成器
function seededRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 9301 + 49297) % 233280;
    return state / 233280;
  };
}

// Helper: Generate date string for past N days
// ヘルパー: 過去N日間の日付文字列を生成
function getDateRange(daysBack: number): string[] {
  const dates: string[] = [];
  const today = new Date("2024-01-20"); // Fixed date for consistent demo data

  for (let i = daysBack; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    dates.push(date.toISOString().split("T")[0]);
  }

  return dates;
}

// Generate QR scan events
// QRスキャンイベントを生成
function generateQrScans(): QrScanEvent[] {
  const scans: QrScanEvent[] = [];
  const dates = getDateRange(30); // Last 30 days
  const random = seededRandom(12345);

  dates.forEach((date, dateIndex) => {
    // More scans on weekends (Sat=5, Sun=6)
    // 週末により多くのスキャン（土曜=5、日曜=6）
    const dayOfWeek = (dateIndex + 3) % 7; // Arbitrary start day
    const isWeekend = dayOfWeek === 5 || dayOfWeek === 6;
    const baseScansPerDay = isWeekend ? 60 : 40;

    // Generate scans across mall hours (10:00 - 22:00)
    // 営業時間全体でスキャンを生成（10:00～22:00）
    for (let hour = 10; hour <= 22; hour++) {
      // Peak hours: 12-14 (lunch), 18-21 (dinner/evening)
      // ピークタイム: 12-14時（ランチ）、18-21時（ディナー/夜）
      let hourMultiplier = 1.0;
      if (hour >= 12 && hour <= 14) hourMultiplier = 2.0; // Lunch peak
      if (hour >= 18 && hour <= 21) hourMultiplier = 2.5; // Evening peak

      const scansThisHour = Math.floor(baseScansPerDay / 13 * hourMultiplier);

      for (let i = 0; i < scansThisHour; i++) {
        const floor = FLOORS[Math.floor(random() * FLOORS.length)];
        let zone = ZONES[Math.floor(random() * ZONES.length)];

        // Entrance has more scans during entry hours (10-12, 18-20)
        // エントランスは入場時間帯により多くのスキャン（10-12時、18-20時）
        if ((hour >= 10 && hour <= 12) || (hour >= 18 && hour <= 20)) {
          if (random() < 0.3) zone = "Entrance";
        }

        // Food Court peaks during meal times
        // フードコートは食事時間にピーク
        if ((hour >= 12 && hour <= 14) || (hour >= 18 && hour <= 20)) {
          if (random() < 0.4) zone = "Food Court";
        }

        // Cinema Area popular in evening
        // シネマエリアは夕方に人気
        if (hour >= 19 && hour <= 21) {
          if (random() < 0.25) zone = "Cinema Area";
        }

        const minute = Math.floor(random() * 60);
        const occurredAt = `${date}T${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}:00Z`;

        scans.push({
          id: `qr_${date}_${hour}_${i}`,
          occurredAt,
          date,
          hour,
          mallId: MALL_ID,
          floor,
          zone,
          qrLocationId: `qr_${floor}_${zone.replace(/\s/g, "_")}_${Math.floor(random() * 3) + 1}`,
          deviceType: DEVICE_TYPES[Math.floor(random() * DEVICE_TYPES.length)],
          sourceLanguage: LANGUAGES[Math.floor(random() * LANGUAGES.length)],
        });
      }
    }
  });

  return scans;
}

// Generate gap sessions from QR scans
// QRスキャンからGapセッションを生成
function generateGapSessions(qrScans: QrScanEvent[]): GapSession[] {
  const sessions: GapSession[] = [];
  const random = seededRandom(54321);

  // About 40-50% of QR scans lead to gap sessions
  // QRスキャンの約40-50%がGapセッションにつながる
  qrScans.forEach((scan) => {
    if (random() < 0.45) {
      const sessionId = `session_${scan.id}`;

      // Session duration: mostly 3-8 minutes
      // セッション時間: ほとんどが3-8分
      const sessionDurationMinutes = Math.floor(random() * 6) + 3;

      // Gap minutes planned: weighted toward common values
      // 計画されたGap時間: 一般的な値に重み付け
      const gapOptions = [15, 20, 30, 30, 45, 60, 60, 60, 90, 120];
      const gapMinutesPlanned = gapOptions[Math.floor(random() * gapOptions.length)];

      // Activities viewed and saved
      // 閲覧・保存されたアクティビティ
      const activitiesViewed = Math.floor(random() * 8) + 2; // 2-10
      const activitiesSaved = Math.floor(random() * Math.min(activitiesViewed, 5)); // 0-5

      sessions.push({
        id: sessionId,
        startedAt: scan.occurredAt,
        date: scan.date,
        hour: scan.hour,
        mallId: scan.mallId,
        floor: scan.floor,
        zone: scan.zone,
        qrLocationId: scan.qrLocationId,
        sessionDurationMinutes,
        gapMinutesPlanned,
        activitiesViewed,
        activitiesSaved,
      });
    }
  });

  return sessions;
}

// Generate activity bookings from gap sessions
// Gapセッションからアクティビティ予約を生成
function generateBookings(sessions: GapSession[]): ActivityBooking[] {
  const bookings: ActivityBooking[] = [];
  const random = seededRandom(98765);

  // About 25-35% of sessions lead to bookings
  // セッションの約25-35%が予約につながる
  sessions.forEach((session) => {
    // Higher conversion if user saved activities
    // アクティビティを保存したユーザーはコンバージョンが高い
    const conversionRate = session.activitiesSaved > 0 ? 0.35 : 0.15;

    if (random() < conversionRate) {
      // Pick an activity that matches the zone/floor if possible
      // 可能であれば、ゾーン/フロアに合ったアクティビティを選択
      let activity = ACTIVITIES[Math.floor(random() * ACTIVITIES.length)];

      // 60% chance to pick zone-matching activity
      // 60%の確率でゾーンに合ったアクティビティを選択
      if (random() < 0.6) {
        const matching = ACTIVITIES.filter(a => a.zone === session.zone);
        if (matching.length > 0) {
          activity = matching[Math.floor(random() * matching.length)];
        }
      }

      bookings.push({
        id: `booking_${session.id}`,
        createdAt: session.startedAt,
        date: session.date,
        hour: session.hour,
        mallId: session.mallId,
        floor: session.floor,
        zone: session.zone,
        qrLocationId: session.qrLocationId,
        activityId: activity.id,
        activityName: activity.name,
        activityCategory: activity.category,
        priceYen: activity.price + Math.floor((random() - 0.5) * 200), // Small price variance
      });
    }
  });

  return bookings;
}

// Generate and export all sample data
// すべてのサンプルデータを生成してエクスポート
export const QR_SCANS = generateQrScans();
export const GAP_SESSIONS = generateGapSessions(QR_SCANS);
export const ACTIVITY_BOOKINGS = generateBookings(GAP_SESSIONS);

// Export available filters for UI
// UIのために利用可能なフィルターをエクスポート
export const AVAILABLE_FLOORS = FLOORS;
export const AVAILABLE_ZONES = ZONES;

// Log data summary (for debugging)
// データサマリーをログ出力（デバッグ用）
if (typeof window === "undefined") {
  console.log("Sample data generated:");
  console.log(`- QR Scans: ${QR_SCANS.length}`);
  console.log(`- Gap Sessions: ${GAP_SESSIONS.length} (${((GAP_SESSIONS.length / QR_SCANS.length) * 100).toFixed(1)}% of scans)`);
  console.log(`- Bookings: ${ACTIVITY_BOOKINGS.length} (${((ACTIVITY_BOOKINGS.length / GAP_SESSIONS.length) * 100).toFixed(1)}% of sessions)`);
}
