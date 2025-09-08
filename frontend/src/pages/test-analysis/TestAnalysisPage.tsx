import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTestAnalysis } from './hooks/useTestAnalysis';
import { SummaryCards } from './components/SummaryCards';
import { TrendChart } from './components/TrendChart';
import { DistributionChart } from './components/DistributionChart';
import { TableView } from './components/TableView';
import { Recommendations } from './components/Recommendations';

export const TestAnalysisPage: React.FC = () => {
  const [hasCompletedTest, setHasCompletedTest] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const navigate = useNavigate();
  const { data, trend, distribution, details, recommendations, loading, error } = useTestAnalysis();

  useEffect(() => {
    // 检查用户是否完成了测评
    const testAnswers = localStorage.getItem('testAnswers');
    if (testAnswers) {
      setHasCompletedTest(true);
    }
    setIsChecking(false);
  }, []);

  // 如果正在检查，显示加载状态
  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 rounded-full bg-rose-100 mx-auto mb-4 flex items-center justify-center">
            <div className="h-6 w-6 rounded-full bg-rose-600 animate-pulse"></div>
          </div>
          <p className="text-gray-600">正在验证测评状态...</p>
        </div>
      </div>
    );
  }

  // 如果用户没有完成测评，显示引导页面
  if (!hasCompletedTest) {
    return (
      <div className="min-h-screen">
        {/* 背景渐变 */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-rose-50 via-white to-blue-50" aria-hidden />
        
        {/* 顶部导航栏 */}
        <header className="w-full border-b border-gray-100 bg-white/80 backdrop-blur sticky top-0 z-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-rose-600" aria-hidden />
              <span className="text-lg font-semibold">AI恋爱契合度</span>
            </Link>
            <div className="flex items-center gap-3">
              <Link to="/" className="inline-flex rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50">返回首页</Link>
            </div>
          </div>
        </header>

        {/* 未完成测评提示 */}
        <main className="relative">
          <section className="py-16 sm:py-24">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
              <div className="h-20 w-20 rounded-full bg-amber-100 mx-auto mb-6 flex items-center justify-center">
                <span className="text-amber-600 text-3xl">⚠</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 mb-6">
                请先完成测评
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                为了获得个性化的契合度分析报告，你需要先完成我们的科学测评
              </p>
              <div className="space-y-4">
                <Link
                  to="/test"
                  className="inline-flex items-center rounded-md bg-rose-600 px-8 py-3 text-white font-semibold shadow hover:bg-rose-500 transition-colors"
                >
                  开始测评
                </Link>
                <div className="text-sm text-gray-500">
                  测评只需3-5分钟，包含5个核心问题
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 rounded-full bg-rose-100 mx-auto mb-4 flex items-center justify-center">
            <div className="h-6 w-6 rounded-full bg-rose-600 animate-pulse"></div>
          </div>
          <p className="text-gray-600">正在分析你的测评结果...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="h-12 w-12 rounded-full bg-red-100 mx-auto mb-4 flex items-center justify-center">
            <span className="text-red-600 text-xl">⚠</span>
          </div>
          <p className="text-red-600 mb-4">{error || '暂无数据'}</p>
          <Link to="/" className="inline-flex items-center rounded-md bg-rose-600 px-4 py-2 text-white font-medium hover:bg-rose-500">
            返回首页
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* 背景渐变 */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-rose-50 via-white to-blue-50" aria-hidden />
      
      {/* 顶部导航栏 */}
      <header className="w-full border-b border-gray-100 bg-white/80 backdrop-blur sticky top-0 z-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-rose-600" aria-hidden />
            <span className="text-lg font-semibold">AI恋爱契合度</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/" className="inline-flex rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50">返回首页</Link>
          </div>
        </div>
      </header>

      {/* 主要内容区域 */}
      <main className="relative">
        {/* Hero 区域 */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
                你的测评分析报告
              </h1>
              <p className="mt-6 text-lg text-gray-600">
                基于AI算法的深度分析，为你揭示关系契合度的科学洞察
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-gray-600">
                <span className="px-3 py-1 rounded-full bg-white/60 border">科学分析</span>
                <span className="px-3 py-1 rounded-full bg-white/60 border">个性化建议</span>
                <span className="px-3 py-1 rounded-full bg-white/60 border">隐私保护</span>
              </div>
            </div>
          </div>
        </section>

        {/* 概览卡片 */}
        <section className="pb-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SummaryCards
              overallScore={data.overallScore}
              dimensions={data.dimensions}
              recommendation={data.recommendation}
            />
          </div>
        </section>

        {/* 图表分析区域 */}
        <section className="py-16 sm:py-24 bg-white/40">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">深度数据分析</h2>
              <p className="mt-3 text-gray-600">多维度趋势与分布分析，助你更好地了解自己</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="rounded-xl border bg-white p-6 shadow-sm hover:shadow transition">
                <TrendChart data={trend} />
              </div>
              <div className="rounded-xl border bg-white p-6 shadow-sm hover:shadow transition">
                {distribution && (
                  <DistributionChart buckets={distribution.buckets} userPercentile={distribution.userPercentile} />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 详细数据表格 */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">详细测评数据</h2>
              <p className="mt-3 text-gray-600">查看每个维度的具体得分与权重分析</p>
            </div>
            <div className="rounded-xl border bg-white p-6 shadow-sm">
              {details && <TableView items={details.items} total={details.total} />}
            </div>
          </div>
        </section>

        {/* 个性化建议 */}
        <section className="py-16 sm:py-24 bg-white/40">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">个性化建议</h2>
              <p className="mt-3 text-gray-600">基于你的测评结果，我们为你准备了专属的成长建议</p>
            </div>
            <div className="rounded-xl border bg-white p-6 shadow-sm">
              {recommendations && <Recommendations recommendations={recommendations} />}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
