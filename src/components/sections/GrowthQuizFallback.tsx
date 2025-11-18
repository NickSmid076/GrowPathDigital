const GrowthQuizFallback = () => (
  <section className="relative bg-gradient-to-b from-[#050c17] via-[#0c1e35] to-[#050c17] py-[120px]">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,224,198,0.08),transparent_70%)]" />
    <div className="relative mx-auto max-w-[1200px] px-6 md:px-12 lg:px-[120px]" aria-busy="true">
      <div className="mb-16 text-center">
        <span className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.32em] text-white/70">
          Interactive Growth Model
        </span>
        <h2 className="mt-8 font-display text-[clamp(36px,5vw,52px)] font-bold leading-[1.1] text-white">
          See How a Growth System <span className="text-[#00E0C6]">Works</span>
        </h2>
        <p className="mx-auto mt-6 max-w-[720px] text-lg text-white/70">
          Preparing the interactive model that forecasts ROI, automation lift, and marketing efficiency for your firm.
        </p>
      </div>

      <div className="rounded-[32px] border border-white/10 bg-white/[0.04] p-8 md:p-12 backdrop-blur-xl">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-4">
            {[...Array(4)].map((_, index) => (
              <div key={index} className="h-16 rounded-2xl border border-white/10 bg-white/5 animate-pulse" />
            ))}
            <div className="h-12 rounded-2xl bg-gradient-to-r from-gp-emerald/40 to-gp-teal/40 animate-pulse" />
          </div>
          <div className="flex flex-col gap-4">
            <div className="h-52 rounded-2xl border border-white/10 bg-white/5 animate-pulse" />
            <div className="h-20 rounded-2xl border border-white/10 bg-white/5 animate-pulse" />
            <div className="grid grid-cols-2 gap-3">
              <div className="h-16 rounded-2xl border border-white/10 bg-white/5 animate-pulse" />
              <div className="h-16 rounded-2xl border border-white/10 bg-white/5 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default GrowthQuizFallback;
