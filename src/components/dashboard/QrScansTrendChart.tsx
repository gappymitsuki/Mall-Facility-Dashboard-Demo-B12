/**
 * QrScansTrendChart Component
 * Line chart showing QR scan trends by hour
 * 時間別QRスキャントレンドのラインチャート
 */

"use client";

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import type { HourlyData } from "@/lib/types";

type QrScansTrendChartProps = {
  data: HourlyData[];
};

export function QrScansTrendChart({ data }: QrScansTrendChartProps) {
  const isEmpty = data.every((d) => d.count === 0);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          QR Scans by Hour
        </h3>
        <p className="text-sm text-gray-600">
          時間別QRスキャン数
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
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorScans" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="hour"
              stroke="#6b7280"
              fontSize={12}
              tickFormatter={(value) => `${value}:00`}
            />
            <YAxis stroke="#6b7280" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "6px",
                fontSize: "12px",
              }}
              labelFormatter={(value) => `Hour: ${value}:00`}
              formatter={(value: number) => [value, "Scans"]}
            />
            <Area
              type="monotone"
              dataKey="count"
              stroke="#3b82f6"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorScans)"
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
