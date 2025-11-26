// src/components/Hakkimda.jsx
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

export default function Hakkimda() {
  return (
    <>
      <Helmet>
        <title>Kıvanç Karakuş | Psikolog, Terapist, Bilişsel Davranışçı Terapi</title>
        <meta name="description" content="Klinik Psikolog Kıvanç Karakuş'un eğitim geçmişi, psikoterapi yaklaşımı, akademik deneyimleri ve çalışma felsefesi hakkında detaylı bilgi." />
        <link rel="canonical" href="https://kivanckarakus.com/hakkimda" />
      </Helmet>
      
      {/* 1. BÖLÜM: FOTOĞRAF VE GİRİŞ (JSX Yapısı Düzeltildi) */}
      <section className="bg-[#bccbc7] pt-24 md:pt-32 pb-16 md:pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* SOL KOLON: Giriş Metni (Sizin Temizlediğiniz Metin) */}
          <div className="space-y-6 md:space-y-8 text-[#2c3e38] pt-10">
            <h1 className="text-4xl font-serif tracking-tight">Hakkımda</h1>
            
            {/* Metinler DÜZELTİLDİ: İç içe p'ler kaldırıldı, boşluk space-y ile verildi */}
            <div className="text-lg leading-relaxed space-y-4">
              <h2>Merhaba, ben Kıvanç Karakuş.</h2>
              <p> 
                <strong>Çevrimiçi psikoterapi imkanı sunan bir klinik psikoloğum.</strong> Ruh sağlığını iyileştirmek ve yaşam kalitesini artırmak isteyen kişilere değerlendirme ve terapi hizmetleri sunuyorum.
              </p>
              
              <p className="leading-relaxed font-medium">
                Temel olarak kanıta dayalı bir yaklaşım sunması sebebiyle 
                <strong> Bilişsel Davranışçı Terapi ekolünü kullanıyorum</strong>. Depresyon, yaygın kaygı, ilişki ve iletişim sorunları ve travma sonrası stres bozukluğu dahil olmak üzere geniş bir semptom yelpazesi için tedavi sağlıyorum. 
                <strong>Yetişkin ve çocuk-ergen yaş gruplarıyla çalışıyorum.</strong> 
              </p>
            </div>
            
            {/* İLETİŞİM BUTONU KALDIRILDI */}
          </div>

          {/* SAĞ KOLON: Yuvarlak Kesilmiş Fotoğraf */}
          <div className="flex justify-center md:justify-end">
            <img 
              src="/kivanc.jpg" 
              alt="Klinik Psikolog Kıvanç Karakuş Portresi" 
              className="w-full max-w-sm h-auto object-cover rounded-full shadow-2xl aspect-square border-8 border-white/50"
              width="450"
              height="450"
            />
          </div>
        </div>
      </section>

      {/* 2. BÖLÜM: EĞİTİM VE YETERLİLİKLER */}
      <section className="bg-white py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h2 className="text-3xl font-serif text-[#2c3e38] tracking-tight border-b border-gray-200 pb-4 mb-10">
          Eğitim ve Mesleki Yeterlilikler
        </h2>
        
        <div className="space-y-8 text-lg text-gray-700 leading-relaxed">
            
            {/* Yüksek Lisans Bilgisi */}
            <div className="border-l-4 border-teal-700 pl-4">
                <p className="font-semibold text-xl text-[#2c3e38]">Klinik Psikoloji Yüksek Lisans (Tezli)</p>
                <p className="text-base text-gray-500">Ankara Hacı Bayram Veli Üniversitesi</p>
            </div>
            
            {/* Lisans Bilgisi */}
            <div className="border-l-4 border-gray-300 pl-4">
                <p className="font-semibold text-xl text-[#2c3e38]">Psikoloji Lisans (İngilizce)</p>
                <p className="text-base text-gray-500">Çankaya Üniversitesi </p>
            </div>
            
            {/* Mesleki Üyelikler */}
            <div className="pt-4">
                <h3 className="text-xl font-semibold mb-3 text-[#2c3e38]">Mesleki Üyelikler</h3>
                <ul className="list-disc ml-5 space-y-1 text-gray-700">
                    <li>Türk Psikologlar Derneği</li>
                    <li>Bilişsel Davranışçı Psikoterapiler Derneği</li>
                </ul>
            </div>
        </div>
      </section>

      {/* 3. BÖLÜM: MESLEKİ EĞİTİMLER VE SERTİFİKALAR (YENİ EKLENDİ) */}
      {/* CV'den BDT ve Test eğitimleri verisi eklendi */}
      <section className="bg-white py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-gray-100">
        <h2 className="text-3xl font-serif text-[#2c3e38] tracking-tight border-b border-gray-200 pb-4 mb-10">
          Mesleki Eğitimler ve Sertifikalar
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-lg text-gray-700 leading-relaxed">
            
            {/* SOL KOLON: BDT ve Süpervizyon Eğitimleri */}
            <div className="space-y-6">
                <h3 className="text-xl font-semibold text-teal-700 border-b border-teal-100 pb-2">Bilişsel Davranışçı Terapi (BDT) Eğitimleri</h3>
                <ul className="list-disc ml-5 space-y-3">
                    <li><strong>2025</strong> - Çocuk ve Ergen (70 saat) - Bilişsel Davranışçı Psikoterapiler Derneği</li>
                    <li><strong>2023</strong> - Kuram, Beceri ve Süpervizyon (80 saat) - Bilişsel Davranışçı Psikoterapiler Derneği</li>
                    <li><strong>2022</strong> - Klinik Süpervizyon (45 saat) - Ankara Hacı Bayram Veli Üniversitesi</li>
                    <li><strong>2021</strong> - Temel Eğitim (45 saat) - Ankara Hacı Bayram Veli Üniversitesi</li>
                </ul>
            </div>

            {/* SAĞ KOLON: Psikometrik ve Test Eğitimleri */}
            <div className="space-y-6">
                <h3 className="text-xl font-semibold text-teal-700 border-b border-teal-100 pb-2">Psikometrik Değerlendirme</h3>
                <ul className="list-disc ml-5 space-y-3">
                    <li> <strong>2022</strong> - Projektif ve Objektif Testler - Prof. Dr. Hatice Demirbaş</li>
                    <li> <strong>2018</strong> - Objektif Testler - Uzm. Psk. Koray Onuk</li>
                    <li> <strong>2018</strong> - Nöropsikolojik Testler - Dr. Hande Kaynak</li>
                </ul>
            </div>
        </div>
      </section>
      
      {/* 4. BÖLÜM: DENEYİM VE YAYINLAR (Sizin Metniniz Korundu) */}
      <section className="bg-white py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 border-t border-gray-100">
        
        {/* SOL: DENEYİM */}
        <div>
          <h2 className="text-3xl font-serif text-[#2c3e38] tracking-tight border-b border-gray-200 pb-4 mb-8">
            Klinik ve Akademik Deneyim
          </h2>
          <ul className="space-y-5 text-gray-700 text-lg">
            
            <li className="font-medium text-[#2c3e38]">Klinik Psikolog </li>
            <li className="text-base mb-3">Alanya Üniversitesi Mart 2025 - Devam</li>

            <li className="font-medium text-[#2c3e38]">Öğretim Görevlisi</li>
            <li className="text-base mb-3">Alanya Üniversitesi (Eylül 2022 – Ocak 2023)</li>
          </ul>
        </div>
        
        {/* SAĞ: AKADEMİK YAYINLAR */}
        <div>
          <h2 className="text-3xl font-serif text-[#2c3e38] tracking-tight border-b border-gray-200 pb-4 mb-8">
            Akademik Çalışmalar ve Yayınlar
          </h2>
          <ul className="space-y-5 text-teal-700 text-lg list-disc pl-5">
            
            <li className="text-gray-700">
                <span className="font-semibold text-gray-800">Kitap Bölümü:</span> Film Tasarımı Sürecinde Bilişsel Modelle Karakter Yaratmak. Film Tasarımında Yaratıcı Süreçler. Nobel Yayınları (2024) 
            </li>

            <li className="text-gray-700">
              <span className="font-semibold text-gray-800">Uluslararası Bilimsel Toplantı Bildirisi:</span> Sosyal medyaya bağlı ikincil travmatik stres: Oluş nedenleri üzerine kuramsal bir inceleme (IX. Uluslararası Sosyal Bilimler Kongresi, 2024)
            </li>

            <li className="text-gray-700">
              <span className="font-semibold text-gray-800">Yüksek Lisans Tezi:</span> Sosyal Medya Kullanıcılarında İkincil Travmatik Stres ve Travma Geçmişi Arasındaki İlişkide Stresle Başa Çıkma Yollarının Düzenleyici Rolü (2024)
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}