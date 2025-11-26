import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  // Yıl bilgisini otomatik almak için
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ÜST KISIM: 3 KOLONLU YAPI */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-16">
          
          {/* 1. KOLON: LOGO */}
          <div className="flex justify-center md:justify-start items-start">
            {/* Yuvarlak Logo Alanı (Görseldeki gibi) */}
            <div className="w-40 h-40 bg-[#bccbc7] rounded-full flex items-center justify-center shadow-sm">
                 <img 
                    src="/logo2.png" 
                    alt="Klinik Psikolog Kıvanç Karakuş Logo" 
                    className="w-24 h-auto opacity-90" 
                 />
            </div>
          </div>

          {/* 2. KOLON: İLETİŞİM BİLGİLERİ */}
          <div className="text-center md:text-left space-y-6">
            <div>
                <h3 className="font-serif text-2xl text-[#2c3e38] font-bold tracking-tight">
                    Kıvanç Karakuş
                </h3>
                <p className="text-[#4a5f58] font-medium mt-1">
                    Klinik Psikolog
                </p>
            </div>

            <div>
                <p className="text-sm text-gray-400 mt-1">Çevrimiçi Psikoterapi Hizmeti </p>
            </div>

            <div className="text-gray-700 font-medium space-y-2 pt-2">
                <p>
                    <span className="font-bold text-[#2c3e38]">Telefon: </span> +90 537 931 73 83
                </p>
                <p>
                    <span className="font-bold text-[#2c3e38]">E-posta: </span> <a href="mailto:psk.kivanckarakus@gmail.com" className="hover:text-teal-700 transition-colors">psk.kivanckarakus@gmail.com</a>
                </p>
            </div>
          </div>

          {/* 3. KOLON: MENÜ (Görseldeki gibi ikiye bölünmüş liste) */}
          <div className="text-center md:text-left">
            <h4 className="font-bold text-[#2c3e38] mb-6 text-lg">Menü</h4>
            
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-gray-600">
                {/* Sol Liste */}
                <div className="space-y-3 flex flex-col">
                    <Link to="/" className="hover:text-teal-700 transition-colors">Ana Sayfa</Link>
                    <Link to="/terapiler" className="hover:text-teal-700 transition-colors">Terapiler</Link>
                    <Link to="/blog" className="hover:text-teal-700 transition-colors">Blog</Link>
                </div>

                {/* Sağ Liste */}
                <div className="space-y-3 flex flex-col">
                    <Link to="/hakkimda" className="hover:text-teal-700 transition-colors">Hakkımda</Link>
                    <Link to="/iletisim" className="hover:text-teal-700 transition-colors">İletişim</Link>
                    <Link to="/iletisim" className="font-medium text-teal-700 hover:text-teal-900">Randevu Al</Link>
                </div>
            </div>
          </div>

        </div>

        {/* ALT KISIM: COPYRIGHT */}
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
            <p>&copy; {currentYear} Kıvanç Karakuş. Tüm hakları saklıdır.</p>
            <p className="mt-2 md:mt-0">
                Web Tasarım & Geliştirme: <span className="font-medium text-gray-700">Selvi Ece DUGAN</span>
            </p>
        </div>

      </div>
    </footer>
  );
}