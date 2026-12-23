"use client";

import Image from "next/image";

const depoimentos = [
  { src: "/assets/depoimentos/depo_01_sebastian_125k.webp", alt: "Sebastián - $125.000" },
  { src: "/assets/depoimentos/depo_02_martin_438k.webp", alt: "Martín - $438.000" },
  { src: "/assets/depoimentos/depo_03_camila_100k.webp", alt: "Camila - $100.000" },
  { src: "/assets/depoimentos/depo_04_diego_24k.webp", alt: "Diego - $24.000" },
  { src: "/assets/depoimentos/depo_05_valentina_436k.webp", alt: "Valentina - $436.000" },
  { src: "/assets/depoimentos/depo_06_nicolas_1333k.webp", alt: "Nicolás - $1.333.000" },
  { src: "/assets/depoimentos/depo_07_javiera_sweet180k.webp", alt: "Javiera - $180.000" },
];

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.375a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

function ArrowDown() {
  return (
    <div className="flex justify-center py-6">
      <svg
        className="w-6 h-6 text-[#25D366]/60 animate-bounce-arrow"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050508] overflow-hidden">
      {/* SECTION 1: HERO */}
      <section className="relative min-h-screen w-full flex flex-col items-center justify-center px-5">
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/hero-bg.webp"
            alt=""
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050508]/70 via-[#050508]/40 to-[#050508]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-lg mx-auto text-center pt-16 pb-8">
          <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366]/10 border border-[#25D366]/25 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-[pulse_2s_ease-in-out_infinite]" />
            <span className="text-[#25D366] text-xs font-semibold tracking-widest uppercase">
              Señales en vivo
            </span>
          </div>

          <h1 className="animate-fade-up [animation-delay:100ms] text-[2rem] sm:text-5xl font-black leading-[1.1] tracking-tight mb-5">
            Las señales VIP que{" "}
            <span className="text-gradient-green">pagan de verdad</span>
          </h1>

          <p className="animate-fade-up [animation-delay:200ms] text-base sm:text-lg text-white/70 leading-relaxed mb-8 max-w-md mx-auto font-[family-name:var(--font-inter)]">
            Únete a la comunidad que transforma{" "}
            <span className="text-white font-semibold">20 lucas en 100 lucas</span>{" "}
            con minutos VIP verificados por I.A.
          </p>

          <div className="animate-fade-up [animation-delay:300ms]">
            <button className="group relative w-full max-w-sm mx-auto flex items-center justify-center gap-3 overflow-hidden rounded-2xl bg-[#25D366] px-8 py-5 text-white shadow-[0_0_30px_rgba(37,211,102,0.3)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(37,211,102,0.5)] active:scale-95 animate-pulse-glow cursor-pointer">
              <div className="absolute inset-0 overflow-hidden rounded-2xl">
                <div className="absolute h-full w-full -translate-x-full translate-y-full rotate-45 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
              </div>
              <WhatsAppIcon className="w-6 h-6 relative z-10" />
              <span className="relative z-10 text-lg font-bold uppercase tracking-wide">
                Unirme al grupo
              </span>
            </button>
          </div>

          <div className="animate-fade-up [animation-delay:400ms] mt-8 flex items-center justify-center gap-6 text-white/40 text-xs font-medium font-[family-name:var(--font-inter)]">
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-[#25D366]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              100% Gratuito
            </div>
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-[#25D366]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              92% Asertividad
            </div>
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-[#25D366]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Vía WhatsApp
            </div>
          </div>
        </div>

        <ArrowDown />
      </section>

      {/* SECTION 2: TESTIMONIALS CAROUSEL */}
      <section className="relative py-16 sm:py-24 bg-[#050508]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[#25D366]/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-lg mx-auto text-center px-5 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
            <span className="text-white/60 text-xs font-semibold tracking-widest uppercase">
              Resultados reales
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black leading-tight tracking-tight mb-4">
            Nuestros miembros ya{" "}
            <span className="text-gradient-green">están ganando</span>
          </h2>

          <p className="text-sm sm:text-base text-white/50 leading-relaxed font-[family-name:var(--font-inter)]">
            Mira los resultados reales de personas que siguen nuestras señales VIP todos los días
          </p>
        </div>

        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-[#050508] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-[#050508] to-transparent z-10 pointer-events-none" />

          <div className="flex animate-scroll-carousel hover:[animation-play-state:paused]">
            {[...depoimentos, ...depoimentos].map((depo, i) => (
              <div key={i} className="flex-shrink-0 w-[260px] sm:w-[300px] mx-3">
                <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/[0.03] backdrop-blur-sm shadow-lg hover:border-[#25D366]/30 transition-colors duration-500">
                  <Image
                    src={depo.src}
                    alt={depo.alt}
                    width={300}
                    height={534}
                    className="w-full h-auto"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-sm mx-auto mt-12 px-5">
          <button className="group relative w-full flex items-center justify-center gap-3 overflow-hidden rounded-2xl bg-[#25D366] px-8 py-5 text-white shadow-[0_0_25px_rgba(37,211,102,0.25)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(37,211,102,0.4)] active:scale-95 cursor-pointer">
            <div className="absolute inset-0 overflow-hidden rounded-2xl">
              <div className="absolute h-full w-full -translate-x-full translate-y-full rotate-45 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
            </div>
            <WhatsAppIcon className="w-6 h-6 relative z-10" />
            <span className="relative z-10 text-lg font-bold uppercase tracking-wide">
              Quiero ganar también
            </span>
          </button>
        </div>
      </section>
    </main>
  );
}
