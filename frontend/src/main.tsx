import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './styles.css';
import { HomePage } from './pages/home/HomePage';
import { TestPage } from './pages/test';
import { TestAnalysisPage } from './pages/test-analysis';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/test" element={<TestPage />} />
        <Route path="/test-analysis" element={<TestAnalysisPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);





