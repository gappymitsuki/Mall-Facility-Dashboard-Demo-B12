/**
 * GapUsageDistributionChart Component
 * Bar chart showing distribution of gap-time usage by time bucket
 * Gap-time利用時間の分布バーチャート
 */

"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import type { GapTimeBucket } from "@/lib/types";

type GapUsageDistributionChartProps = {
  data: GapTimeBucket[];
};

export function GapUsageDistributionChart({ data }: GapUsageDistributionChartProps) {
  const isEmpty = data.every((d) => d.count === 0);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Gap-Time Usage Distribution
        </h3>
        <p className="text-sm text-gray-600">
          Gap-time利用時間の分布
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
                dataKey="bucket"
                stroke="#6b7280"
                fontSize={12}
              />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "6px",
                  fontSize: "12px",
                }}
                formatter={(value: number) => [value, "Sessions"]}
              />
              <Bar dataKey="count" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>

          {/* Summary Stats */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              {data.map((bucket, index) => (
                <div key={index}>
                  <p className="text-gray-600 mb-1">{bucket.bucket}</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {bucket.count}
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
