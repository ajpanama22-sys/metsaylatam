'use client';

import { useState } from 'react';
import { translations, Lang } from '@/lib/translations';

export default function Home() {
  const [lang, setLang] = useState<Lang>('es');
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      {/* Header */}
      <header className="bg-[#0A1628] text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tight">
            METSAY <span className="text-[#C9A227]">LATAM</span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#inicio" className="hover:text-[#C9A227] transition">{t.nav.home}</a>
            <a href="#nosotros" className="hover:text-[#C9A227] transition">{t.nav.about}</a>
            <a href="#productos" className="hover:text-[#C9A227] transition">{t.nav.products}</a>
            <a href="#marcas" className="hover:text-[#C9A227] transition">{t.nav.brands}</a>
            <a href="#catalogos" className="hover:text-[#C9A227] transition">{t.nav.downloads}</a>
            <a href="#contacto" className="hover:text-[#C9A227] transition">{t.nav.contact}</a>
          </nav>
          <div className="flex gap-2">
            {(['es', 'pt', 'en'] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-3 py-1 rounded text-xs font-semibold ${lang === l ? 'bg-[#C9A227] text-[#0A1628]' : 'bg-white/10 hover:bg-white/20'}`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="inicio" className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1600&q=80"
          alt="Metsay Latam"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0A1628]/70" />
        <div className="relative z-10 text-center text-white max-w-4xl px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">{t.hero.title}</h1>
          <p className="text-xl md:text-2xl mb-10 text-gray-200">{t.hero.subtitle}</p>
          <a href="#productos" className="btn-primary inline-block text-lg">
            {t.hero.cta}
          </a>
        </div>
      </section>

      {/* About */}
      <section id="nosotros" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="section-title">{t.about.title}</h2>
            <p className="text-lg leading-relaxed text-gray-700">{t.about.text}</p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80"
            alt="Producción"
            className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
          />
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-[#0A1628] text-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {t.stats.map((stat, i) => (
            <div key={i}>
              <div className="text-5xl font-bold text-[#C9A227] mb-2">{stat.value}</div>
              <div className="text-sm uppercase tracking-wider opacity-80">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Brands */}
      <section id="marcas" className="py-24 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="section-title text-center">{t.brands.title}</h2>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            {t.brands.items.map((brand, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition">
                <h3 className="text-2xl font-bold text-[#0A1628] mb-4">{brand.name}</h3>
                <p className="text-gray-600">{brand.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="productos" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="section-title text-center">{t.products.title}</h2>
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            {t.products.categories.map((cat, i) => (
              <div key={i} className="flex gap-6 p-6 rounded-2xl border border-gray-100 hover:border-[#C9A227]/50 transition">
                <div className="w-20 h-20 bg-[#0A1628] rounded-xl flex items-center justify-center text-[#C9A227] text-2xl font-bold flex-shrink-0">
                  {i + 1}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{cat.name}</h3>
                  <p className="text-gray-600">{cat.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <img
              src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80"
              alt="Productos"
              className="rounded-2xl shadow-2xl mx-auto max-w-2xl w-full"
            />
          </div>
        </div>
      </section>

      {/* Downloads */}
      <section id="catalogos" className="py-24 bg-[#F8F9FA]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="section-title">{t.downloads.title}</h2>
          <p className="text-lg text-gray-700 mb-12">{t.downloads.text}</p>
          <div className="grid md:grid-cols-3 gap-6">
            {t.downloads.files.map((file, i) => (
              <a
                key={i}
                href={`/pdfs/${file.file}`}
                className="block bg-white p-6 rounded-xl shadow hover:shadow-lg border border-gray-100 transition"
                download
              >
                <div className="text-[#C9A227] text-4xl mb-3">📄</div>
                <div className="font-semibold">{file.name}</div>
                <div className="text-sm text-gray-500 mt-2">PDF</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contacto" className="py-24 bg-[#0A1628] text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">{t.contact.title}</h2>
          <p className="text-xl mb-10 opacity-90">{t.contact.text}</p>
          <div className="grid md:grid-cols-3 gap-8 text-left max-w-3xl mx-auto">
            <div>
              <div className="text-[#C9A227] font-semibold mb-2">Email</div>
              <a href={`mailto:${t.contact.email}`} className="hover:underline">{t.contact.email}</a>
            </div>
            <div>
              <div className="text-[#C9A227] font-semibold mb-2">Teléfono</div>
              <div>{t.contact.phone}</div>
            </div>
            <div>
              <div className="text-[#C9A227] font-semibold mb-2">Horario</div>
              <div>{t.contact.hours}</div>
            </div>
          </div>
          <p className="mt-10 text-sm opacity-70">{t.contact.address}</p>
          <p className="mt-4 text-xs opacity-50">Contacto provisional — actualizaremos con los datos oficiales cuando los proporcione.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-400 py-8 text-center text-sm">
        <div className="max-w-7xl mx-auto px-6">
          {t.footer}
        </div>
      </footer>
    </div>
  );
}
