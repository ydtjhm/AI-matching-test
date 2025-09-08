import React from 'react';

type Story = { name: string; match: number; text: string };

const stories: Story[] = [
  { name: '晨晨 & 逸凡', match: 92, text: '3周确定关系，半年订婚。测评让我们少走很多弯路。' },
  { name: '可可 & 言诺', match: 88, text: '异地到同城，沟通建议很有用，分歧更少了。' },
  { name: 'Shawn & Zoe', match: 90, text: '契合度报告像说明书，帮我们看清彼此。' },
];

export const SuccessStories: React.FC = () => {
  return (
    <section id="stories" className="py-16 sm:py-24 bg-gradient-to-b from-white to-rose-50/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">真实的匹配故事</h2>
        <p className="mt-3 text-gray-600">他们通过科学匹配遇见对的人，你也可以。</p>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {stories.map((s) => (
            <article key={s.name} className="rounded-2xl border bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">{s.name}</h3>
                <span className="text-rose-700 font-bold">{s.match}%</span>
              </div>
              <p className="mt-3 text-gray-700">{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};





