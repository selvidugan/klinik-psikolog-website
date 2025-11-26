import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <>
      <Helmet>
        <title>Klinik Psikolog Kıvanç Karakuş | Bireysel Terapi İstanbul</title>
        <meta name="description" content="İstanbul'da hizmet veren Klinik Psikolog Kıvanç Karakuş. Bireysel terapi, kaygı, depresyon ve stres yönetimi konularında profesyonel psikolojik destek." />
        <link rel="canonical" href="https://kivanckarakus.com/" />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "Physician",
              "name": "Klinik Psikolog Kıvanç Karakuş",
              "image": "https://kivanckarakus.com/hero1.png",
              "description": "İstanbul merkezli klinik psikolog.",
              "address": { "@type": "PostalAddress", "addressLocality": "İstanbul", "addressCountry": "TR" }
            }
          `}
        </script>
      </Helmet>

      {/* pt-32 md:pt-40: Navbar ile arayı açtık */}
      <section className="relative w-full min-h-screen bg-[#bccbc7] flex items-center pt-32 md:pt-40 overflow-hidden">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-28 items-center z-10 relative pb-32">
          
          {/* SOL: METİNLER */}
          <div className="space-y-6 md:space-y-8 text-center md:text-left z-20">
            <div>
              {/* İsim */}
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif text-[#2c3e38] tracking-tight leading-[1.1] whitespace-nowrap">
                Kıvanç Karakuş
              </h1>
              {/* Unvan: Hizalı ve Vurgulu */}
              <h2 className="text-xl md:text-2xl text-[#4a5f58] mt-3 font-medium tracking-wide">
                Klinik Psikolog
              </h2>
            </div>
            
            <p className="text-lg md:text-xl text-[#2c3e38] leading-relaxed max-w-lg font-light mx-auto md:mx-0 opacity-90">
              Ruh sağlığını ele almak ve yaşam kalitelerini artırmak isteyenler için, kanıta dayalı bireysel terapi ve değerlendirme hizmetleri.
            </p>
            
            <div className="pt-6">
                <Link to="/iletisim" className="inline-block bg-[#2c3e38] text-white px-8 py-3.5 rounded shadow-xl hover:bg-[#1a2622] hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 font-medium">
                    Randevu Al
                </Link>
            </div>
          </div>

          {/* SAĞ: GÖRSEL */}
          <div className="flex justify-center md:justify-end relative z-10 mt-10 md:mt-0">
              {/* BLEND EFEKTİ: mix-blend-multiply geri getirildi.
                  Bu özellik resmin arkasındaki beyazlığı siler ve arka planla bütünleştirir. */}
              <img 
                src="/hero1.png" 
                alt="Klinik Psikolog Kıvanç Karakuş" 
                className="w-full max-w-lg h-auto object-contain mix-blend-multiply opacity-90"
                width="600"
                height="600"
                loading="eager"
              />
          </div>
        </div>

        {/* ALT DALGA EFEKTİ (Beyaz) */}
        <div className="absolute bottom-0 left-0 w-full leading-none z-0">
           <svg className="w-full h-[120px] md:h-[200px]" viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <path fill="#ffffff" fillOpacity="0.3" d="M0,160L48,176C96,192,192,224,288,224C384,224,480,192,576,165.3C672,139,768,117,864,128C960,139,1056,181,1152,197.3C1248,213,1344,203,1392,197.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
              <path fill="#ffffff" fillOpacity="0.6" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,250.7C960,235,1056,181,1152,165.3C1248,149,1344,171,1392,181.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
              <path fill="#ffffff" fillOpacity="1" d="M0,256L48,261.3C96,267,192,277,288,266.7C384,256,480,224,576,213.3C672,203,768,213,864,229.3C960,245,1056,267,1152,256C1248,245,1344,203,1392,181.3L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
           </svg>
        </div>
      </section>
    </>
  );
}