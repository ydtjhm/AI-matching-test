import React from 'react';
import { DimensionScore } from '../types/testAnalysis';

type SummaryCardsProps = {
  overallScore: number;
  dimensions: DimensionScore[];
  recommendation: string;
};

export const SummaryCards: React.FC<SummaryCardsProps> = ({ overallScore, dimensions, recommendation }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* 总体分数卡片 */}
      <div className="rounded-xl border bg-white p-6 shadow-sm hover:shadow transition">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-10 w-10 rounded-md bg-rose-100 text-rose-700 grid place-items-center font-bold">
            📊
          </div>
          <h3 className="text-lg font-semibold text-gray-900">总体契合度</h3>
        </div>
        <div className="text-4xl font-extrabold text-rose-600 mb-2">{overallScore}</div>
        <div className="text-sm text-gray-600">基于多维度综合评估</div>
        <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-rose-600 h-2 rounded-full transition-all duration-500" 
            style={{ width: `${overallScore}%` }}
          ></div>
        </div>
      </div>

      {/* 核心维度卡片 */}
      <div className="rounded-xl border bg-white p-6 shadow-sm hover:shadow transition">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-10 w-10 rounded-md bg-blue-100 text-blue-700 grid place-items-center font-bold">
            🎯
          </div>
          <h3 className="text-lg font-semibold text-gray-900">核心维度</h3>
        </div>
        <div className="space-y-3">
          {dimensions.map((dimension) => (
            <div key={dimension.id} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-blue-600"></div>
                <span className="text-sm text-gray-700">{dimension.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-900">{dimension.value}</span>
                {dimension.levelLabel && (
                  <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700">
                    {dimension.levelLabel}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 关键建议卡片 */}
      <div className="rounded-xl border bg-white p-6 shadow-sm hover:shadow transition">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-10 w-10 rounded-md bg-green-100 text-green-700 grid place-items-center font-bold">
            💡
          </div>
          <h3 className="text-lg font-semibold text-gray-900">关键建议</h3>
        </div>
        <p className="text-sm text-gray-700 leading-relaxed">{recommendation}</p>
      </div>
    </div>
  );
};



