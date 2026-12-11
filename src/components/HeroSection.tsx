import React from 'react';
import { Search, Sparkles, X } from 'lucide-react';
import { useFestivals } from '../context/FestivalContext';

export const HeroSection: React.FC = () => {
  const { filters, setFilters } = useFestivals();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters((prev) => ({ ...prev, searchQuery: e.target.value }));
  };

  const clearSearch = () => {
    setFilters((prev) => ({ ...prev, searchQuery: '' }));
  };

  return (
    <section className="relative overflow-hidden bg-[#f9f6ef] text-stone-850 pt-8 pb-10 sm:pt-12 sm:pb-14 px-4 sm:px-6 lg:px-8 border-b border-[#e5ded0]">
      {/* Hero Background Image */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <img
          src="/assets/aistudio/fondofiestas1_c453d48d.png"
          alt="Paisajes y símbolos de la provincia de Buenos Aires"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        {/* Soft translucent wash so the panoramic artwork shows through vividly while keeping black typography crisp */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#faf8f5]/55 via-[#faf8f5]/40 to-[#faf8f5]/75" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        {/* Brand Logo Emblem */}
        <div className="flex justify-center mb-4 sm:mb-5">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white p-1 shadow-md border-2 border-amber-300/80 hover:scale-105 transition-transform duration-300 cursor-default">
            <img
              src="/images/logo.png"
              alt="Fiestas de la Provincia de Buenos Aires"
              className="w-full h-full object-cover rounded-full"
            />
          </div>
        </div>

        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/90 backdrop-blur-xs border border-sky-200 text-sky-800 text-[11px] sm:text-xs font-semibold uppercase tracking-wider mb-3 sm:mb-5 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-sky-600 shrink-0" />
          <span>Guía Cultural & Turismo Bonaerense</span>
        </div>

        {/* Main Title - en una sola línea para web y celular, todo en negrita sin subrayado y TODO EN COLOR NEGRO */}
        <div className="w-full flex justify-center items-center overflow-x-hidden px-1">
          <h1 
            className="font-black tracking-tight whitespace-nowrap leading-tight text-center select-none text-black drop-shadow-[0_1px_10px_rgba(255,255,255,0.95)]"
            style={{ 
              fontSize: 'clamp(0.85rem, 4.15vw, 2.75rem)',
              fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif",
              color: '#000000'
            }}
          >
            Fiestas de la provincia de Buenos Aires
          </h1>
        </div>

        {/* Subtitle / presentation */}
        <p className="mt-3 sm:mt-5 text-sm sm:text-base md:text-lg text-stone-900 font-medium max-w-2xl mx-auto leading-relaxed px-4 py-2 rounded-2xl bg-white/65 backdrop-blur-xs shadow-2xs">
          Descubrí la riqueza viva de nuestras comunidades: celebraciones gastronómicas, destrezas criollas, festivales musicales, ferias productivas y carnavales en cada rincón de los municipios bonaerenses.
        </p>

        {/* Search Bar */}
        <div className="mt-6 sm:mt-8 max-w-2xl mx-auto">
          <div className="relative group shadow-md sm:shadow-lg rounded-2xl bg-white p-1.5 sm:p-2 border border-[#ded5c5] focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-100 transition-all flex items-center gap-2">
            <div className="pl-2 sm:pl-3 text-sky-600 shrink-0">
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <input
              id="hero-search-input"
              type="text"
              value={filters.searchQuery}
              onChange={handleSearchChange}
              placeholder="Buscá por fiesta, localidad, partido o fecha..."
              className="w-full py-2 px-1 sm:py-2.5 sm:px-2 bg-transparent text-stone-900 placeholder-stone-400 text-xs sm:text-base focus:outline-none"
            />
            {filters.searchQuery && (
              <button
                onClick={clearSearch}
                className="p-1.5 text-stone-400 hover:text-stone-700 rounded-lg hover:bg-stone-100 transition-colors shrink-0"
                title="Limpiar búsqueda"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => {
                const el = document.getElementById('catalogo-de-fiestas');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white font-bold text-xs sm:text-sm transition-all shadow-xs active:scale-95 whitespace-nowrap shrink-0"
            >
              Explorar Fiestas
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
