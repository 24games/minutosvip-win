"use client";

export default function TutorialPage() {
  return (
    <main className="min-h-screen bg-[#050508] flex flex-col items-center justify-center px-5 py-12">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#25D366]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-lg w-full mx-auto text-center">
        <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366]/10 border border-[#25D366]/25 mb-6">
          <span className="text-[#25D366] text-xs font-semibold tracking-widest uppercase">
            Tutorial
          </span>
        </div>

        <h1 className="animate-fade-up [animation-delay:100ms] text-2xl sm:text-4xl font-black leading-tight tracking-tight mb-3">
          Aprende a seguir un{" "}
          <span className="text-gradient-green">minuto VIP</span>
        </h1>

        <p className="animate-fade-up [animation-delay:200ms] text-sm sm:text-base text-white/60 leading-relaxed mb-8 font-[family-name:var(--font-inter)]">
          En menos de 20 segundos te mostramos cómo aprovechar las señales al tiro
        </p>

        {/* Video container */}
        <div className="animate-fade-up [animation-delay:300ms] relative mx-auto max-w-[360px] sm:max-w-[400px]">
          <div className="rounded-3xl overflow-hidden border-2 border-white/10 shadow-[0_0_40px_rgba(37,211,102,0.1)] bg-black">
            <video
              className="w-full h-auto"
              controls
              playsInline
              preload="metadata"
              poster=""
            >
              <source src="/assets/video/tutorial-web.mp4" type="video/mp4" />
            </video>
          </div>

          {/* Decorative glow behind video */}
          <div className="absolute -inset-4 bg-[#25D366]/5 rounded-[2rem] blur-2xl -z-10" />
        </div>

        {/* CTA */}
        <div className="animate-fade-up [animation-delay:400ms] mt-10">
          <button className="group relative w-full max-w-sm mx-auto flex items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-[#25D366] to-[#1ed760] px-8 py-5 text-white shadow-[0_0_30px_rgba(37,211,102,0.3)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_50px_rgba(37,211,102,0.5)] active:scale-95 animate-pulse-glow cursor-pointer">
            <div className="absolute inset-0 overflow-hidden rounded-2xl">
              <div className="absolute h-full w-full -translate-x-full translate-y-full rotate-45 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
            </div>
            <span className="relative z-10 text-lg font-extrabold uppercase tracking-wider">
              Haz tu depósito ahora
            </span>
            <svg className="relative z-10 w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>

        <p className="mt-6 text-xs text-white/30 font-[family-name:var(--font-inter)]">
          +18 &middot; Juega con responsabilidad
        </p>
      </div>
    </main>
  );
}
