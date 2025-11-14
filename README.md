# Gappy Mall Analytics Dashboard Demo

**EN**: Mall / Facility Analytics Dashboard Demo – QR scans, gap-time usage, and activity conversion based on sample Gappy data.

**JP**: 商業施設向けのアナリティクスダッシュボードデモ。館内QRスキャン・Gap-time利用・アクティビティ予約コンバージョンをサンプルデータで可視化します。

---

## Overview / 概要

This is a **proof-of-concept (PoC) dashboard** built for **Gappy**, an AI-powered "gap-time things-to-do" platform for inbound travelers in Japan. This dashboard is designed to demonstrate facility-level insights to shopping malls, station buildings, and commercial facilities.

これは、訪日旅行者向けのAI搭載「Gap-time（隙間時間）アクティビティプラットフォーム」である **Gappy** のために構築された **概念実証（PoC）ダッシュボード** です。このダッシュボードは、ショッピングモール、駅ビル、商業施設に対して施設レベルのインサイトを示すために設計されています。

### What This Dashboard Shows / ダッシュボードの内容

The dashboard visualizes:

1. **QR Scan Trends** – Number of QR scans by hour, floor, and zone
2. **Conversion Funnel** – QR scans → Gap sessions → Activity bookings
3. **Gap-Time Usage Distribution** – How users plan their gap-time (15/30/60+ min buckets)
4. **Zone Performance** – Conversion rates by facility zone (Food Court, Fashion Zone, etc.)
5. **Top Activities** – Most booked activities driven by Gappy

ダッシュボードは以下を可視化します：

1. **QRスキャントレンド** – 時間別、フロア別、ゾーン別のQRスキャン数
2. **コンバージョンファネル** – QRスキャン → Gapセッション → アクティビティ予約
3. **Gap-time利用分布** – ユーザーがどのようにGap-timeを計画するか（15/30/60分以上のバケット）
4. **ゾーン別パフォーマンス** – 施設ゾーン別のコンバージョン率（フードコート、ファッションゾーンなど）
5. **トップアクティビティ** – Gappyから最も予約されたアクティビティ

---

## Technology Stack / 技術スタック

- **Framework**: [Next.js](https://nextjs.org/) (v15, App Router)
- **Language**: TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## Getting Started / 使い方

### Prerequisites / 前提条件

- Node.js 18.x or higher
- npm or yarn

### Installation / インストール

1. **Clone the repository** (if applicable):

   ```bash
   git clone <repository-url>
   cd Mall-Facility-Dashboard-Demo-B12
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Run the development server**:

   ```bash
   npm run dev
   ```

4. **Open your browser**:

   Navigate to [http://localhost:3000](http://localhost:3000)

---

## Project Structure / プロジェクト構造

```
mall-facility-dashboard-demo/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Main dashboard page
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   └── dashboard/
│   │       ├── FiltersBar.tsx              # Date/floor/zone filters
│   │       ├── KpiCards.tsx                # Key metrics cards
│   │       ├── QrScansTrendChart.tsx       # Hourly QR scan trends
│   │       ├── FunnelConversionChart.tsx   # Conversion funnel
│   │       ├── GapUsageDistributionChart.tsx # Gap-time distribution
│   │       ├── ZonePerformanceChart.tsx    # Zone-level performance
│   │       └── TopActivitiesTable.tsx      # Top activities table
│   └── lib/
│       ├── types.ts            # TypeScript type definitions
│       ├── sampleData.ts       # Synthetic sample data generation
│       └── aggregations.ts     # Metrics computation functions
├── package.json
├── tsconfig.json
├── next.config.mjs
├── tailwind.config.ts
└── README.md
```

---

## Features / 機能

### 1. Interactive Filters / インタラクティブなフィルター

- **Date Range**: Last 7 days, Last 30 days, or All sample data
- **Floor**: Filter by specific floor (B1, 1F, 2F, 3F) or all floors
- **Zone**: Filter by zone (Food Court, Fashion Zone, Cinema Area, Entrance) or all zones

### 2. Key Performance Indicators (KPIs) / 主要パフォーマンス指標

- Total QR scans
- Total gap sessions
- Total bookings
- Conversion rates (QR → Session, Session → Booking)

### 3. Visual Analytics / ビジュアル分析

- **QR Scans Trend**: Line/area chart showing scans by hour
- **Conversion Funnel**: Horizontal bar chart showing funnel steps
- **Gap-Time Distribution**: Bar chart showing time bucket distribution
- **Zone Performance**: Grouped bar chart comparing zones
- **Top Activities Table**: Ranked table with booking counts and prices

### 4. Empty State Handling / 空状態の処理

All charts and tables gracefully handle empty data with bilingual messages.

---

## Sample Data / サンプルデータ

The dashboard uses **synthetic but realistic data** generated in `src/lib/sampleData.ts`:

- **~1,000+ QR scan events** across 30 days
- **~450+ gap sessions** (45% conversion from scans)
- **~140+ activity bookings** (30% conversion from sessions)

Data is distributed across:

- **Floors**: B1, 1F, 2F, 3F
- **Zones**: Food Court, Fashion Zone, Cinema Area, Entrance
- **Hours**: 10:00 - 22:00 (typical mall hours)
- **Peak times**: Lunch (12-14) and dinner/evening (18-21)

---

## How to Extend / 拡張方法

### Replace Sample Data with Real API / サンプルデータを実APIに置き換える

1. Modify `src/lib/sampleData.ts` to fetch from your API:

   ```typescript
   export async function fetchQrScans(): Promise<QrScanEvent[]> {
     const res = await fetch('/api/qr-scans');
     return res.json();
   }
   ```

2. Update `src/app/page.tsx` to use async data fetching:

   ```typescript
   const [qrScans, setQrScans] = useState<QrScanEvent[]>([]);

   useEffect(() => {
     fetchQrScans().then(setQrScans);
   }, []);
   ```

### Add New Metrics / 新しい指標を追加

1. Define new aggregation functions in `src/lib/aggregations.ts`
2. Create new chart components in `src/components/dashboard/`
3. Add them to the dashboard page in `src/app/page.tsx`

### Export Data / データエクスポート機能

To add CSV/Excel export:

1. Install a library like `papaparse` or `xlsx`
2. Add export buttons to each chart/table component
3. Generate downloadable files from the aggregated data

---

## Build for Production / 本番ビルド

To build the application for production:

```bash
npm run build
npm start
```

This will create an optimized production build in the `.next` directory.

---

## Deployment / デプロイ

This Next.js app can be deployed to:

- **Vercel** (recommended for Next.js): [https://vercel.com](https://vercel.com)
- **Netlify**: [https://netlify.com](https://netlify.com)
- **AWS Amplify**, **Google Cloud Run**, or any Node.js hosting platform

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

---

## Use Cases for Commercial Facilities / 商業施設での活用例

This dashboard helps facility managers understand:

1. **QR Placement Effectiveness**: Which locations (floors/zones) drive the most engagement?
2. **Visitor Behavior**: When do visitors scan QRs and how long do they plan gap-time?
3. **Revenue Opportunities**: Which activities generate the most bookings?
4. **Zone Optimization**: Which areas of the facility convert best?

このダッシュボードは、施設管理者が以下を理解するのに役立ちます：

1. **QR配置の効果**: どの場所（フロア/ゾーン）が最もエンゲージメントを生むか？
2. **来館者の行動**: 来館者はいつQRをスキャンし、どれくらいのGap-timeを計画するか？
3. **収益機会**: どのアクティビティが最も予約を生むか？
4. **ゾーンの最適化**: 施設のどのエリアが最もコンバージョンが高いか？

---

## License / ライセンス

This is a demo project for Gappy. For commercial use or integration inquiries, please contact the Gappy team.

これはGappyのデモプロジェクトです。商用利用や連携についてのお問い合わせは、Gappyチームまでご連絡ください。

---

## Support / サポート

For questions or support, please contact:

- **Email**: [Contact Gappy Team]
- **Website**: [Gappy Website URL]

---

## Screenshots / スクリーンショット

*Add screenshots here once the app is running*

---

**Built with ❤️ for Gappy by the development team**
