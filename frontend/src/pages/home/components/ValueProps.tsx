import React from 'react';

const features = [
  { title: '科学匹配', desc: '融合MBTI与大五人格，AI多维建模，结果更可信。' },
  { title: '3分钟见结果', desc: '20-30题核心测评设计，即刻生成契合度与建议。' },
  { title: '无需注册', desc: '零门槛试用，隐私优先，先体验再决定。' },
  { title: '持续优化', desc: '算法基于匿名反馈持续学习，越用越懂你。' },
];

export const ValueProps: React.FC = () => {
  return (
    <section id="value" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">为什么选择我们</h2>
        <p className="mt-3 text-gray-600">从科学到体验，我们在每个细节都为更好的匹配而设计。</p>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl border bg-white p-6 shadow-sm hover:shadow transition">
              <div className="h-10 w-10 rounded-md bg-rose-100 text-rose-700 grid place-items-center font-bold">✓</div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">{f.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4 text-sm text-gray-600">
          <span className="px-3 py-1 rounded-full bg-gray-50 border">数据加密传输</span>
          <span className="px-3 py-1 rounded-full bg-gray-50 border">匿名测评</span>
          <span className="px-3 py-1 rounded-full bg-gray-50 border">隐私可控</span>
        </div>
      </div>
    </section>
  );
};





