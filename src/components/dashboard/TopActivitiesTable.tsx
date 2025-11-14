/**
 * TopActivitiesTable Component
 * Table showing top activities by booking count
 * 予約数トップのアクティビティテーブル
 */

"use client";

import type { TopActivity } from "@/lib/types";
import { Trophy, Star } from "lucide-react";

type TopActivitiesTableProps = {
  data: TopActivity[];
};

export function TopActivitiesTable({ data }: TopActivitiesTableProps) {
  const isEmpty = data.length === 0;

  const getCategoryColor = (category: string): string => {
    const colors: Record<string, string> = {
      Food: "bg-orange-100 text-orange-800",
      Beauty: "bg-pink-100 text-pink-800",
      Entertainment: "bg-purple-100 text-purple-800",
      Wellness: "bg-green-100 text-green-800",
      Leisure: "bg-blue-100 text-blue-800",
    };
    return colors[category] || "bg-gray-100 text-gray-800";
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="w-5 h-5 text-yellow-500" />;
    if (rank === 2) return <Trophy className="w-5 h-5 text-gray-400" />;
    if (rank === 3) return <Trophy className="w-5 h-5 text-amber-600" />;
    return <Star className="w-4 h-4 text-gray-400" />;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Top Activities Driven by Gappy
        </h3>
        <p className="text-sm text-gray-600">
          Gappyから生まれたトップアクティビティ
        </p>
      </div>

      {isEmpty ? (
        <div className="py-12 text-center text-gray-500">
          <p>No booking data for this filter selection.</p>
          <p className="text-sm">このフィルター選択に該当する予約データがありません。</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-2 font-semibold text-gray-700">
                  Rank
                  <br />
                  <span className="text-xs font-normal text-gray-500">順位</span>
                </th>
                <th className="text-left py-3 px-2 font-semibold text-gray-700">
                  Activity Name
                  <br />
                  <span className="text-xs font-normal text-gray-500">アクティビティ名</span>
                </th>
                <th className="text-left py-3 px-2 font-semibold text-gray-700">
                  Category
                  <br />
                  <span className="text-xs font-normal text-gray-500">カテゴリ</span>
                </th>
                <th className="text-center py-3 px-2 font-semibold text-gray-700">
                  Bookings
                  <br />
                  <span className="text-xs font-normal text-gray-500">予約数</span>
                </th>
                <th className="text-right py-3 px-2 font-semibold text-gray-700">
                  Avg Price
                  <br />
                  <span className="text-xs font-normal text-gray-500">平均価格</span>
                </th>
                <th className="text-center py-3 px-2 font-semibold text-gray-700">
                  Top Floor
                  <br />
                  <span className="text-xs font-normal text-gray-500">主フロア</span>
                </th>
                <th className="text-left py-3 px-2 font-semibold text-gray-700">
                  Top Zone
                  <br />
                  <span className="text-xs font-normal text-gray-500">主ゾーン</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((activity, index) => (
                <tr
                  key={activity.activityId}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-2">
                      {getRankIcon(index + 1)}
                      <span className="font-semibold text-gray-700">{index + 1}</span>
                    </div>
                  </td>
                  <td className="py-3 px-2 font-medium text-gray-900">
                    {activity.activityName}
                  </td>
                  <td className="py-3 px-2">
                    <span
                      className={`inline-block px-2 py-1 rounded text-xs font-medium ${getCategoryColor(
                        activity.activityCategory
                      )}`}
                    >
                      {activity.activityCategory}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-center">
                    <span className="font-semibold text-gray-900">
                      {activity.bookings}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-right text-gray-900">
                    ¥{Math.round(activity.avgPriceYen).toLocaleString()}
                  </td>
                  <td className="py-3 px-2 text-center text-gray-700 font-medium">
                    {activity.topFloor}
                  </td>
                  <td className="py-3 px-2 text-gray-700">
                    {activity.topZone}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
