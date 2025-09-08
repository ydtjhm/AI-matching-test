import React from 'react';
import { Recommendation } from '../types/testAnalysis';

type RecommendationsProps = {
  recommendations: Recommendation[];
};

export const Recommendations: React.FC<RecommendationsProps> = ({ recommendations }) => {
  const handleAction = (actionType: string, id: string) => {
    // 埋点：记录建议点击
    console.log('Recommendation clicked:', { actionType, id });
    
    // 根据动作类型跳转或执行相应操作
    switch (actionType) {
      case 'complete_test':
        // 跳转到测评页面
        window.location.href = '/test';
        break;
      case 'start_match':
        // 跳转到匹配页面
        window.location.href = '/match';
        break;
      case 'consult':
        // 跳转到咨询页面
        window.location.href = '/consult';
        break;
      default:
        console.warn('Unknown action type:', actionType);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6">
        {recommendations
          .sort((a, b) => a.priority - b.priority)
          .map((rec) => (
            <div key={rec.id} className="rounded-xl border bg-white p-6 shadow-sm hover:shadow transition">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-lg bg-rose-100 text-rose-700 grid place-items-center font-bold flex-shrink-0">
                  {rec.priority}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-lg font-semibold text-gray-900">{rec.title}</h4>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-100 text-rose-800">
                      优先级 {rec.priority}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">{rec.reason}</p>
                  <button
                    onClick={() => handleAction(rec.actionType, rec.id)}
                    className="inline-flex items-center rounded-md bg-rose-600 px-4 py-2 text-white text-sm font-medium shadow hover:bg-rose-500 transition-colors"
                  >
                    {rec.actionLabel}
                  </button>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

