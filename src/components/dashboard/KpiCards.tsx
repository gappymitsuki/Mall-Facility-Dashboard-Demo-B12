/**
 * KpiCards Component
 * Display key performance indicator cards with metrics
 * 主要パフォーマンス指標カードの表示
 */

"use client";

import type { MallKpis } from "@/lib/types";
import { QrCode, Users, ShoppingBag, TrendingUp, ArrowRight } from "lucide-react";

type KpiCardsProps = {
  kpis: MallKpis;
};

export function KpiCards({ kpis }: KpiCardsProps) {
  const formatPercent = (value: number): string => {
    return `${(value * 100).toFixed(1)}%`;
  };

  const cards = [
    {
      title: "QR Scans",
      subtitle: "QRスキャン数",
      value: kpis.totalQrScans.toLocaleString(),
      icon: QrCode,
      color: "blue",
      description: "Total QR code scans in facility",
    },
    {
      title: "Gap Sessions",
      subtitle: "Gapセッション数",
      value: kpis.totalSessions.toLocaleString(),
      icon: Users,
      color: "purple",
      description: `${formatPercent(kpis.scanToSessionRate)} of scans`,
    },
    {
      title: "Bookings",
      subtitle: "予約数",
      value: kpis.totalBookings.toLocaleString(),
      icon: ShoppingBag,
      color: "green",
      description: `${formatPercent(kpis.sessionToBookingRate)} of sessions`,
    },
    {
      title: "Overall Conversion",
      subtitle: "全体コンバージョン",
      value: formatPercent(
        kpis.totalQrScans > 0 ? kpis.totalBookings / kpis.totalQrScans : 0
      ),
      icon: TrendingUp,
      color: "orange",
      description: "QR scan to booking",
    },
  ];

  const colorClasses: Record<string, { bg: string; icon: string; border: string }> = {
    blue: { bg: "bg-blue-50", icon: "text-blue-600", border: "border-blue-200" },
    purple: { bg: "bg-purple-50", icon: "text-purple-600", border: "border-purple-200" },
    green: { bg: "bg-green-50", icon: "text-green-600", border: "border-green-200" },
    orange: { bg: "bg-orange-50", icon: "text-orange-600", border: "border-orange-200" },
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((card, index) => {
        const colors = colorClasses[card.color];
        const Icon = card.icon;

        return (
          <div
            key={index}
            className={`bg-white rounded-lg shadow-sm border ${colors.border} p-5 hover:shadow-md transition-shadow`}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-sm font-medium text-gray-600">{card.title}</p>
                <p className="text-xs text-gray-500">{card.subtitle}</p>
              </div>
              <div className={`${colors.bg} p-2 rounded-lg`}>
                <Icon className={`w-5 h-5 ${colors.icon}`} />
              </div>
            </div>
            <div className="mb-2">
              <p className="text-3xl font-bold text-gray-900">{card.value}</p>
            </div>
            <div className="flex items-center text-xs text-gray-600">
              <span>{card.description}</span>
            </div>
          </div>
        );
      })}

      {/* Conversion Flow Indicator */}
      <div className="col-span-1 md:col-span-2 lg:col-span-4 mt-2">
        <div className="flex items-center justify-center gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <QrCode className="w-4 h-4" />
            <span>QR Scan</span>
          </div>
          <ArrowRight className="w-4 h-4 text-gray-400" />
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span>Gap Session ({formatPercent(kpis.scanToSessionRate)})</span>
          </div>
          <ArrowRight className="w-4 h-4 text-gray-400" />
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4" />
            <span>Booking ({formatPercent(kpis.sessionToBookingRate)})</span>
          </div>
        </div>
      </div>
    </div>
  );
}
