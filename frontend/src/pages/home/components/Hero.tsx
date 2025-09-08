import React from 'react';
import { Link } from 'react-router-dom';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-rose-50 via-white to-blue-50" aria-hidden />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid md:grid-cols-2 items-center gap-12">
          <div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
              用科学的方式，遇见对的人
            </h1>
            <p className="mt-6 text-lg text-gray-600">
              基于心理学与AI算法的多维匹配模型，3分钟测评，即刻获得你的关系契合度与匹配建议。
            </p>
            <div className="mt-8 flex gap-4" id="start">
              <Link to="/test" className="inline-flex items-center rounded-md bg-rose-600 px-6 py-3 text-white font-semibold shadow hover:bg-rose-500">
                立即开始测评
              </Link>
              <a href="#value" className="inline-flex items-center rounded-md border px-6 py-3 font-semibold text-gray-700 hover:bg-gray-50">
                了解原理
              </a>
            </div>
            <p className="mt-3 text-sm text-gray-500">无需注册 · 免费试用 · 结果即时可见</p>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-white shadow-lg ring-1 ring-gray-100 flex items-center justify-center">
              <div className="p-8 text-center">
                <p className="text-xl font-semibold text-gray-800">AI 契合度预测</p>
                <p className="mt-2 text-gray-600">示意图区域（后续替换为插画/三维图）</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};





