import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="w-full border-b border-gray-100 bg-white/80 backdrop-blur sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-rose-600" aria-hidden />
          <span className="text-lg font-semibold">AI恋爱契合度</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600">
          <a href="#value" className="hover:text-gray-900">产品价值</a>
          <a href="#stories" className="hover:text-gray-900">成功案例</a>
          <a href="#start" className="hover:text-gray-900">开始体验</a>
        </nav>
        <div className="flex items-center gap-3">
          <button className="hidden sm:inline-flex rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50">中文</button>
          <a href="#start" className="inline-flex rounded-md bg-rose-600 px-4 py-2 text-white text-sm font-medium shadow hover:bg-rose-500">立即测评</a>
        </div>
      </div>
    </header>
  );
};





