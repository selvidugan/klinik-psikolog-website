// src/components/ApproachSummary.jsx (DÜZELTİLDİ)
import React from 'react';
import { Link } from 'react-router-dom';

export default function ApproachSummary() {
  return (
    <section className="bg-white py-16 md:py-28 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      
      <h2 className="text-3xl md:text-4xl font-serif text-[#2c3e38] tracking-tight mb-8">
        Psikoterapi Yaklaşımım
      </h2>

      <div className="max-w-3xl mx-auto space-y-6">
        <p className="text-xl text-gray-700 leading-relaxed font-light">
          Bireysel terapiye olan yaklaşımım, her danışanın benzersiz hikayesine odaklanır. Danışanlarıma 
          <strong> Bilişsel Davranışçı Terapi (BDT) </strong> temelleri ve teknikleri ile destek sunarak, sadece semptomları değil, bu semptomlara neden olan kök inançları dönüştürmeyi hedeflerim.
        </p>

        <p className="text-xl text-gray-700 leading-relaxed font-light">
          Amacım, danışanlarıma kalıcı bir değişim aracı olarak kullanabilecekleri içsel kaynaklarını keşfetmelerinde rehberlik etmektir.
        </p>
      </div>
      
      {/* Detay sayfasına yönlendirme */}
      <div className="mt-12">
        <Link 
          to="/terapiler" 
          className="text-lg font-medium text-teal-700 hover:text-teal-900 border-b-2 border-teal-700 hover:border-teal-900 transition-colors duration-300"
        >
          Psikoterapi Yaklaşımımı Detaylı İncele →
        </Link>
      </div>
      
    </section>
  );
}