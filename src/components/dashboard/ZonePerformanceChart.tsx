/**
 * ZonePerformanceChart Component
 * Chart showing performance metrics by zone
 * ゾーン別パフォーマンス指標チャート
 */

"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import type { ZonePerformance } from "@/lib/types";

type ZonePerformanceChartProps = {
  data: ZonePerformance[];
};

export function ZonePerformanceChart({ data }: ZonePerformanceChartProps) {
  const isEmpty = data.length === 0 || data.every((d) => d.bookings === 0);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Zone Performance
        </h3>
        <p className="text-sm text-gray-600">
          ゾーン別パフォーマンス
        </p>
      </div>

      {isEmpty ? (
        <div className="h-[300px] flex items-center justify-center text-gray-500">
          <div className="text-center">
            <p>No data for this filter selection.</p>
            <p className="text-sm">このフィルター選択に該当するデータがありません。</p>
          </div>
        </div>
      ) : (
        <>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="zone"
                stroke="#6b7280"
                fontSize={11}
                angle={-15}
                textAnchor="end"
                height={60}
              />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "6px",
                  fontSize: "12px",
                }}
              />
              <Legend wrapperStyle={{ fontSize: "12px" }} />
              <Bar dataKey="qrScans" fill="#3b82f6" name="QR Scans" radius={[4, 4, 0, 0]} />
              <Bar dataKey="sessions" fill="#8b5cf6" name="Sessions" radius={[4, 4, 0, 0]} />
              <Bar dataKey="bookings" fill="#10b981" name="Bookings" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>

          {/* Conversion Rates by Zone */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-xs font-medium text-gray-700 mb-2">
              Conversion Rates by Zone / ゾーン別コンバージョン率
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {data.slice(0, 4).map((zone) => (
                <div key={zone.zone} className="text-xs">
                  <p className="text-gray-600 mb-1 font-medium truncate">
                    {zone.zone}
                  </p>
                  <p className="text-gray-900">
                    QR→Session: <span className="font-semibold">
                      {(zone.scanToSessionRate * 100).toFixed(1)}%
                    </span>
                  </p>
                  <p className="text-gray-900">
                    Session→Booking: <span className="font-semibold">
                      {(zone.sessionToBookingRate * 100).toFixed(1)}%
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
