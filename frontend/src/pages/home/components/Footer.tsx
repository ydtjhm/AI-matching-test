import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 text-sm text-gray-600">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-rose-600" aria-hidden />
            <span className="font-semibold text-gray-900">AI恋爱契合度</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-gray-900">隐私政策</a>
            <a href="#" className="hover:text-gray-900">服务条款</a>
            <a href="#" className="hover:text-gray-900">联系我们</a>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" aria-label="WeChat" className="hover:text-gray-900">WeChat</a>
            <a href="#" aria-label="Weibo" className="hover:text-gray-900">Weibo</a>
          </div>
        </div>
        <p className="mt-6">© {new Date().getFullYear()} AI Match. 保留所有权利。</p>
      </div>
    </footer>
  );
};





