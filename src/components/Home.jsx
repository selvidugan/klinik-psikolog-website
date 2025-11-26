// src/components/Home.jsx
import React from 'react';
import Hero from './Hero'; // Ana görsel bölüm
import ApproachSummary from './ApproachSummary.jsx'; // Hakkımda/Yaklaşım özeti

export default function Home() {
  return (
    // <main> etiketi SEO açısından sayfanın ana içeriği olduğunu belirtir.
    <main>
      
      {/* 1. Kısım: Karşılama ve İlk İzlenim */}
      <Hero />
      
      {/* 2. Kısım: Hakkımda/Yaklaşım Kısa Özeti (Detay sayfasına yönlendirir) */}
      <ApproachSummary />
      
      {/* Sıradaki bölümler (Terapiler Özeti, Blog Önizlemesi vb.)
        buraya eklenecektir.
      */}
      
    </main>
  );
}