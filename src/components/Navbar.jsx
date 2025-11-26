import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // TİTREME ÇÖZÜMÜ:
  // Pasif linklerde 'border-transparent' var. Aktiflerde 'border-teal-700'.
  // Her ikisinde de 'border-b-2' ve 'py-1' olduğu için yükseklik değişmez, yazı zıplamaz.
  const activeStyle = "text-[#2c3e38] border-b-2 border-teal-700 font-bold transition-colors py-1";
  const passiveStyle = "text-gray-700 hover:text-teal-700 font-medium transition-colors border-b-2 border-transparent py-1";
  
  const getLinkClass = (path) => {
    return location.pathname === path ? activeStyle : passiveStyle;
  };

  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-white/0 backdrop-blur-sm border-b border-white/10">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
            
            {/* SOL: LOGO VE İSİM */}
            <Link to="/" className="flex items-center space-x-3 cursor-pointer">
                <img src="/logo2.png" alt="Kıvanç Karakuş" className="flex-shrink-0 w-12 h-auto" />
            </Link>

            {/* SAĞ GRUP (Linkler + Buton) */}
            <div className="flex items-center space-x-8 ml-auto">
                
                {/* MASAÜSTÜ MENÜSÜ */}
                <div className="hidden md:flex items-center space-x-8">
                    <Link to="/" className={getLinkClass('/')}>Ana Sayfa</Link>
                    <Link to="/hakkimda" className={getLinkClass('/hakkimda')}>Hakkımda</Link>
                    <Link to="/terapiler" className={getLinkClass('/terapiler')}>Terapiler</Link>
                    <Link to="/blog" className={getLinkClass('/blog')}>Blog</Link>
                    <Link to="/iletisim" className={getLinkClass('/iletisim')}>İletişim</Link>
                </div>

                {/* MASAÜSTÜ BUTON */}
                <div className="hidden md:block">
                    <Link to="/iletisim" className="bg-white text-[#2c3e38] px-6 py-2.5 rounded shadow-sm hover:bg-[#f3f4f6] transition-all font-medium border border-[#2c3e38]/10">
                        Randevu Al
                    </Link>
                </div>
                
                {/* MOBİL HAMBURGER İKONU */}
                <div className="md:hidden flex items-center">
                    <button onClick={() => setIsOpen(!isOpen)} className="text-[#2c3e38] focus:outline-none p-2">
                        {isOpen ? (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
                        )}
                    </button>
                </div>
            </div>
        </div>
      </div>

      {/* MOBİL MENÜ AÇILIR KUTUSU */}
      {isOpen && (
        <div className="md:hidden bg-[#bccbc7]/95 backdrop-blur-md border-t border-white/20 absolute w-full left-0 shadow-lg">
            <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col items-center">
                <Link to="/" onClick={() => setIsOpen(false)} className={getLinkClass('/') + " block w-full text-center"}>Ana Sayfa</Link>
                <Link to="/hakkimda" onClick={() => setIsOpen(false)} className={getLinkClass('/hakkimda') + " block w-full text-center"}>Hakkımda</Link>
                <Link to="/terapiler" onClick={() => setIsOpen(false)} className={getLinkClass('/terapiler') + " block w-full text-center"}>Terapiler</Link>
                <Link to="/blog" onClick={() => setIsOpen(false)} className={getLinkClass('/blog') + " block w-full text-center"}>Blog</Link>
                <Link to="/iletisim" onClick={() => setIsOpen(false)} className={getLinkClass('/iletisim') + " block w-full text-center"}>İletişim</Link>
                
                <Link to="/iletisim" onClick={() => setIsOpen(false)} className="block w-full text-center px-3 py-3 mt-4 bg-[#2c3e38] text-white font-medium rounded-md shadow-md">Randevu Al</Link>
            </div>
        </div>
      )}
    </nav>
  );
}