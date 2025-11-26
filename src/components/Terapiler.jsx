// src/components/Terapiler.jsx
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const uzmanlikAlanlari = [
  "Depresyon Yönetimi",
  "Sosyal Kaygı ve Fobiler",
  "Obsesif Kompulsif Bozukluk (OKB)",
  "Yeme Bozuklukları (Binge Eating)",
  "Öfke Kontrolü ve Stres",
  "Travma ve Yas Süreci",
  "İlişki ve İletişim Sorunları",
  "Panik Atak ve Yaygın Kaygı"
];

export default function Terapiler() {
  return (
    <>
      <Helmet>
        <title>Kıvanç Karakuş | Bilişsel Davranışçı Terapi (BDT) ve Uzmanlık Alanları</title>
        <meta name="description" content="Klinik Psikolog Kıvanç Karakuş'un temel yaklaşımı olan Bilişsel Davranışçı Terapi (BDT) ile desteklenen uzmanlık alanları." />
        <link rel="canonical" href="https://kivanckarakus.com/terapiler" />
      </Helmet>
      
      <section className="bg-white pt-24 pb-16 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* BDT ANA METİN BÖLÜMÜ (3 Kolonlu Ana Yapı) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-24 items-start">
          
          {/* SOL KOLON: BDT Görseli/İkonu */}

          <div className="md:col-span-1 flex flex-col items-center justify-center pt-8">
              <div className="w-full max-w-[250px] h-auto p-4 bg-teal-50 rounded-xl shadow-xl border border-teal-100">
                  {/* Görsel Yolu Güncellendi */}
                  <img 
                      src="/cbt.png" 
                      alt="Bilişsel Davranışçı Terapi Düşünce Duygu Davranış Döngüsü Şeması" 
                      className="w-full h-auto object-contain"
                  />
              </div>
              <p className="text-sm mt-3 text-gray-500 font-medium">Temel Yaklaşım: Bilişsel Şema</p>
          </div>

          {/* SAĞ KOLON: BDT Açıklaması */}
          <div className="md:col-span-2 space-y-8">
            <h1 className="text-5xl font-serif text-[#2c3e38] tracking-tight border-b-2 border-[#4a5f58]/20 pb-4 mb-8">
              Temel Yaklaşım: Bilişsel Davranışçı Terapi
            </h1>

            {/* Markdown düzeltildi (<strong> eklendi) */}
            <p className="text-lg text-gray-800 leading-relaxed">
              Psikoterapi sürecimin temelini, danışanların düşünce kalıpları, duyguları ve davranışları arasındaki ilişkiyi anlama üzerine kurulmuş bir ekol olan 
              <strong> Bilişsel Davranışçı Terapi (BDT) </strong> oluşturur. BDT, anlık semptomların hafifletilmesinde bilimsel olarak en geçerli ve kanıtlanmış yöntemlerden biridir.
            </p>
            <p className="text-lg text-gray-800 leading-relaxed">
              Danışanlarımla işbirliği içinde, olumsuz ve yerleşik düşünce döngülerini belirler, test eder ve daha işlevsel, gerçekçi düşüncelerle değiştirmeyi hedefleriz. Bu süreç, sadece sorun çözme değil, aynı zamanda 
              <strong> kalıcı kişisel gelişim </strong> ve 
              <strong> duygusal dayanıklılık </strong> inşa etme yolculuğudur.
            </p>

            {/* Link Hedefi Blog'a Yönlendirildi */}
            <Link to="/blog/bdt-terapisi" className="text-lg font-medium text-teal-700 hover:text-teal-900 transition-colors duration-300">
                BDT'nin Detaylarını Blog Yazımda Okuyun →
            </Link>
          </div>
        </div>
        
        {/* --- UZMANLIK ALANLARI (ŞIK VE YAPISAL GRID) --- */}
        {/* mt-10 md:mt-16 ile üst boşluğu azalttık */}
        <div className="mt-10 md:mt-16 border-t border-gray-100 pt-16">
          <h3 className="text-4xl font-serif text-[#2c3e38] text-center mb-12">
            Uzmanlık Alanlarım
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {uzmanlikAlanlari.map((alan) => (
              <div 
                key={alan}
                // Renk ve Hizalama Düzeltmeleri: Kutular artık renkli ve ortalı
                className="bg-teal-50 text-[#2c3e38] font-medium text-lg text-center rounded-xl p-4 shadow-lg 
                           border-b-4 border-teal-200 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer 
                           flex items-center justify-center h-24" // h-24 ile sabit yükseklik
              >
                {alan}
              </div>
            ))}
          </div>
            <p className="text-center mt-10 text-gray-600">
              Uzmanlık alanlarım hakkında daha fazla bilgi almak için 
              <Link to="/iletisim" className="text-teal-700 font-semibold hover:text-teal-900 border-b border-teal-700 ml-1 transition-colors duration-200">
                lütfen iletişime geçiniz.
              </Link>
            </p>
        </div>
        
      </section>
    </>
  );
}