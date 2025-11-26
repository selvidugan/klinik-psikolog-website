// src/App.jsx
import React from 'react'; // React'ı kullanmasak bile JSX için gereklidir
import Navbar from './components/Navbar';
import Home from './components/Home'; // Home'u PascalCase (Büyük Harf) kullan
import Hakkimda from './components/Hakkimda';
import Terapiler from './components/Terapiler';
import Blog from './components/Blog';
import Iletisim from './components/Iletisim';
import Footer from './components/Footer';

import { Routes, Route } from 'react-router-dom';

export default function App() {
  return (
    <div className="font-sans text-gray-900 bg-white min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-grow">
        <Routes>
            {/* TÜM ROUTE TANIMLARI DÜZELTİLDİ VE KAPATILDI */}
            <Route path="/" element={<Home />} />
            <Route path="/hakkimda" element={<Hakkimda />} />
            <Route path="/terapiler" element={<Terapiler />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/iletisim" element={<Iletisim />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}