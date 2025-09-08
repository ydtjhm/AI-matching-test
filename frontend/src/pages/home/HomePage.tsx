import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ValueProps } from './components/ValueProps';
import { SuccessStories } from './components/SuccessStories';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <ValueProps />
        <SuccessStories />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};





