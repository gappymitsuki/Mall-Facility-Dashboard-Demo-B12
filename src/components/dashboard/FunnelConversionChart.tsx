/**
 * FunnelConversionChart Component
 * Funnel visualization showing conversion from QR scans to bookings
 * QRスキャンから予約までのコンバージョンファネル
 */

"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import type { FunnelStep } from "@/lib/types";

type FunnelConversionChartProps = {
  data: FunnelStep[];
};

export function FunnelConversionChart({ data }: FunnelConversionChartProps) {
  const isEmpty = data.every((d) => d.value === 0);

  // Calculate conversion percentages
  const dataWithPercent = data.map((item, index) => {
    let conversionRate = 100;
    if (index > 0 && data[0].value > 0) {
      conversionRate = (item.value / data[0].value) * 100;
    }
    return {
      ...item,
      conversionRate,
    };
  });

  const colors = ["#3b82f6", "#8b5cf6", "#10b981"];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Conversion Funnel
        </h3>
        <p className="text-sm text-gray-600">
          コンバージョンファネル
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
          <ResponsiveContainer width="100%" height={250}>
            <BarChart
              data={dataWithPercent}
              layout="vertical"
              margin={{ top: 5, right: 30, left: 120, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" horizontal={false} />
              <XAxis type="number" stroke="#6b7280" fontSize={12} />
              <YAxis
                type="category"
                dataKey="label"
                stroke="#6b7280"
                fontSize={12}
                width={110}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "6px",
                  fontSize: "12px",
                }}
                formatter={(value: number, name: string, props: any) => [
                  `${value.toLocaleString()} (${props.payload.conversionRate.toFixed(1)}%)`,
                  "Count",
                ]}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {dataWithPercent.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>

          {/* Conversion Rate Summary */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-3 gap-4 text-center text-sm">
              {dataWithPercent.map((item, index) => (
                <div key={index}>
                  <p className="text-gray-600 mb-1 text-xs">{item.label.split("/")[0].trim()}</p>
                  <p className="text-xl font-bold text-gray-900">
                    {item.value.toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {item.conversionRate.toFixed(1)}%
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
