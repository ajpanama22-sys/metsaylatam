'use client';

import { useState } from 'react';
import { translations, Lang } from '@/lib/translations';

export default function Home() {
  const [lang, setLang] = useState<Lang>('es');
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tight text-gray-900">
            METSAY <span className="text-[#4CAF50]">LATAM</span>
          </div>
          <nav className="hidden lg:flex gap-10 text-sm font-medium text-gray-700">
            <a href="#inicio" className="hover:text-[#4CAF50] transition-colors">{t.nav.home}</a>
            <a href="#nosotros" className="hover:text-[#4CAF50] transition-colors">{t.nav.about}</a>
            <a href="#productos" className="hover:text-[#4CAF50] transition-colors">{t.nav.products}</a>
            <a href="#marcas" className="hover:text-[#4CAF50] transition-colors">{t.nav.brands}</a>
            <a href="#catalogos" className="hover:text-[#4CAF50] transition-colors">{t.nav.downloads}</a>
            <a href="#contacto" className="hover:text-[#4CAF50] transition-colors">{t.nav.contact}</a>
          </nav>
          <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
            {(['es', 'pt', 'en'] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${lang === l ? 'bg-[#4CAF50] text-white' : 'text-gray-600 hover:text-gray-900'}`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="inicio" className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1600&q=80"
            alt="Metsay Latam"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/70 to-gray-900/40" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-2xl">
            <div className="inline-block bg-[#4CAF50]/20 text-[#4CAF50] text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
              Lubricantes Premium · Latinoamérica
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
              {t.hero.title}
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 leading-relaxed">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#productos" className="bg-[#4CAF50] hover:bg-[#43A047] text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg shadow-green-900/20">
                {t.hero.cta}
              </a>
              <a href="#contacto" className="border border-white/30 hover:border-white text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 backdrop-blur-sm">
                Contactar
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="nosotros" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="text-[#4CAF50] text-sm font-semibold uppercase tracking-wider mb-4">Sobre Nosotros</div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 leading-tight">{t.about.title}</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">{t.about.text}</p>
            <div className="grid grid-cols-2 gap-6">
              {t.stats.map((stat, i) => (
                <div key={i} className="border-l-4 border-[#4CAF50] pl-4">
                  <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80"
              alt="Producción Metsay"
              className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100">
              <div className="text-3xl font-bold text-[#4CAF50]">10+</div>
              <div className="text-sm text-gray-600">Años de experiencia</div>
            </div>
          </div>
        </div>
      </section>

      {/* Brands */}
      <section id="marcas" className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-[#4CAF50] text-sm font-semibold uppercase tracking-wider mb-4">Portafolio</div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">{t.brands.title}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {t.brands.items.map((brand, i) => (
              <div key={i} className="group bg-white p-10 rounded-2xl border border-gray-100 hover:border-[#4CAF50]/30 hover:shadow-xl transition-all duration-500">
                <div className="w-14 h-14 bg-[#4CAF50]/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#4CAF50] transition-colors">
                  <span className="text-2xl font-bold text-[#4CAF50] group-hover:text-white">{brand.name.charAt(0)}</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{brand.name}</h3>
                <p className="text-gray-600 leading-relaxed">{brand.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="productos" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-[#4CAF50] text-sm font-semibold uppercase tracking-wider mb-4">Soluciones</div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">{t.products.title}</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {t.products.categories.map((cat, i) => (
              <div key={i} className="flex gap-6 p-8 rounded-2xl bg-gray-50 hover:bg-white border border-transparent hover:border-gray-200 transition-all duration-300">
                <div className="w-16 h-16 bg-[#4CAF50] rounded-2xl flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{cat.name}</h3>
                  <p className="text-gray-600">{cat.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-20">
            <img
              src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1200&q=80"
              alt="Productos Metsay"
              className="rounded-2xl shadow-2xl w-full max-w-4xl mx-auto h-[480px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Downloads */}
      <section id="catalogos" className="py-32 bg-gray-900 text-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="text-[#4CAF50] text-sm font-semibold uppercase tracking-wider mb-4">Documentación</div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">{t.downloads.title}</h2>
          <p className="text-xl text-gray-300 mb-16 max-w-2xl mx-auto">{t.downloads.text}</p>
          <div className="grid md:grid-cols-3 gap-6">
            {t.downloads.files.map((file, i) => (
              <a
                key={i}
                href={`/pdfs/${file.file}`}
                className="group block bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#4CAF50]/50 p-8 rounded-2xl transition-all duration-300"
                download
              >
                <div className="text-5xl mb-4">📄</div>
                <div className="font-semibold text-lg mb-1">{file.name}</div>
                <div className="text-sm text-gray-400 group-hover:text-[#4CAF50] transition-colors">Descargar PDF</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contacto" className="py-32 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-[#4CAF50] text-sm font-semibold uppercase tracking-wider mb-4">Hablemos</div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">{t.contact.title}</h2>
            <p className="text-xl text-gray-600">{t.contact.text}</p>
          </div>
          
          <div className="bg-gray-50 rounded-3xl p-10 md:p-14 border border-gray-100">
            <div className="text-center mb-10">
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900">{t.contact.name}</h3>
              <p className="text-lg text-[#4CAF50] font-semibold mt-2">{t.contact.role}</p>
              <p className="text-gray-600 mt-1">{t.contact.region}</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <a href={`tel:${t.contact.phone}`} className="flex flex-col items-center p-6 bg-white rounded-2xl hover:shadow-lg transition-all duration-300 border border-gray-100">
                <div className="w-12 h-12 bg-[#4CAF50]/10 rounded-full flex items-center justify-center mb-4 text-[#4CAF50] text-xl">📞</div>
                <div className="text-sm text-gray-500 uppercase tracking-wide mb-1">Teléfono</div>
                <div className="font-semibold text-gray-900">{t.contact.phone}</div>
              </a>
              <a href={`mailto:${t.contact.email}`} className="flex flex-col items-center p-6 bg-white rounded-2xl hover:shadow-lg transition-all duration-300 border border-gray-100">
                <div className="w-12 h-12 bg-[#4CAF50]/10 rounded-full flex items-center justify-center mb-4 text-[#4CAF50] text-xl">✉️</div>
                <div className="text-sm text-gray-500 uppercase tracking-wide mb-1">Email</div>
                <div className="font-semibold text-gray-900 break-all">{t.contact.email}</div>
              </a>
              <a href="https://www.metsaylube.com" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-6 bg-white rounded-2xl hover:shadow-lg transition-all duration-300 border border-gray-100">
                <div className="w-12 h-12 bg-[#4CAF50]/10 rounded-full flex items-center justify-center mb-4 text-[#4CAF50] text-xl">🌐</div>
                <div className="text-sm text-gray-500 uppercase tracking-wide mb-1">Sitio Web</div>
                <div className="font-semibold text-gray-900">{t.contact.website}</div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="text-xl font-bold text-white mb-4">METSAY LATAM</div>
          <p className="text-sm">{t.footer}</p>
        </div>
      </footer>
    </div>
  );
}
