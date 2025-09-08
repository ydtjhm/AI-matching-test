import React from 'react';
import { DistributionBucket } from '../types/testAnalysis';

type DistributionProps = {
  buckets: DistributionBucket[];
  userPercentile: number;
};

// 简化版本：用条形列表占位
export const DistributionChart: React.FC<DistributionProps> = ({ buckets, userPercentile }) => {
  const maxCount = Math.max(...buckets.map((b) => b.count));
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="h-10 w-10 rounded-md bg-green-100 text-green-700 grid place-items-center font-bold">
          📊
        </div>
        <h3 className="text-lg font-semibold text-gray-900">与同龄人对比</h3>
      </div>
      <div className="space-y-4">
        {buckets.map((b, idx) => (
          <div key={idx} className="flex items-center gap-4">
            <div className="w-24 text-sm font-medium text-gray-700">
              {b.label || b.bucketLabel}
            </div>
            <div className="flex-1 h-4 bg-gray-100 rounded-full relative">
              <div
                className="h-4 bg-gradient-to-r from-rose-400 to-rose-600 rounded-full transition-all duration-500"
                style={{ width: `${(b.count / maxCount) * 100}%` }}
              />
            </div>
            <div className="w-12 text-right text-sm font-medium text-gray-700">{b.count}%</div>
          </div>
        ))}
      </div>
      <div className="mt-6 p-4 bg-rose-50 rounded-lg border border-rose-200">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-rose-600"></div>
          <span className="text-sm font-medium text-rose-800">你的分位：P{userPercentile}</span>
        </div>
        <p className="text-xs text-rose-600 mt-1">在恋爱契合度方面，你超过了 {userPercentile}% 的同龄人</p>
      </div>
    </div>
  );
};
