import React from 'react';
import { Link } from 'react-router-dom';

export const CTASection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">现在出发，遇见更合适的TA</h2>
        <p className="mt-3 text-gray-600">无需注册 · 免费试用 · 结果即时可见 · 隐私可控</p>
        <Link to="/test" className="mt-8 inline-flex items-center rounded-md bg-rose-600 px-8 py-3 text-white font-semibold shadow hover:bg-rose-500">
          立即开始测评
        </Link>
      </div>
    </section>
  );
};





