import React from 'react';
import { TimeSeriesPoint } from '../types/testAnalysis';

type TrendChartProps = {
  data: TimeSeriesPoint[];
};

// 简化版本：无需第三方图表库，先用表格/列表占位
export const TrendChart: React.FC<TrendChartProps> = ({ data }) => {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="h-10 w-10 rounded-md bg-blue-100 text-blue-700 grid place-items-center font-bold">
          📈
        </div>
        <h3 className="text-lg font-semibold text-gray-900">趋势分析</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 border-b">
              <th className="py-3 pr-4 font-medium">时间</th>
              <th className="py-3 pr-4 font-medium">维度</th>
              <th className="py-3 pr-4 font-medium">分数</th>
            </tr>
          </thead>
          <tbody>
            {data.slice(-15).map((p, idx) => (
              <tr key={idx} className="border-b hover:bg-gray-50">
                <td className="py-3 pr-4 text-gray-700">{p.ts.slice(0, 10)}</td>
                <td className="py-3 pr-4 text-gray-700">{p.dimensionId}</td>
                <td className="py-3 pr-4">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-rose-100 text-rose-800">
                    {p.value}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
