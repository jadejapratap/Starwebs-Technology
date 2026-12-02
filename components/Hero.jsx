function Metric({ label, value, width, color }) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-sm font-medium"><span>{label}</span><span>{value}</span></div>
      <div className="h-3 rounded-full bg-ink/10">
        <div className={`bar h-3 rounded-full ${color}`} style={{ width }} />
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-16 md:grid-cols-2 md:pt-24">
      <div>
        <h1 className="font-display text-4xl font-extrabold leading-[1.05] sm:text-6xl">
          Shopify stores that load fast and sell more.
        </h1>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/75">
          Starwebs Technology builds, customizes and speeds up Shopify stores for brands in Ahmedabad and across India.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#contact" className="rounded-full bg-signal px-6 py-3 font-medium text-white hover:bg-ink">Start a project</a>
          <a href="#apps" className="rounded-full border border-ink/25 px-6 py-3 font-medium hover:border-ink">See our apps</a>
        </div>
      </div>

      {/* Store speed report mock: edit values to match a real audit */}
      <div className="rounded-2xl border border-ink/15 bg-white p-6 shadow-sm">
        <p className="font-display text-xl font-bold">Store speed report</p>
        <p className="mb-6 text-sm text-ink/60">Mobile, before and after optimization</p>
        <div className="space-y-5">
          <Metric label="Before" value="45" width="45%" color="bg-sand" />
          <Metric label="After" value="94" width="94%" color="bg-signal" />
          <Metric label="Checkout drop-off" value="-18%" width="62%" color="bg-mint" />
        </div>
        <p className="mt-6 text-xs text-ink/50">Sample figures. Replace with a real client result.</p>
      </div>
    </section>
  );
}
