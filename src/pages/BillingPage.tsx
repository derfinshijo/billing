export function BillingPage() {
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-xl shadow-black/20">
      <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Billing module</p>
      <h2 className="mt-2 text-2xl font-semibold text-white">Professional POS experience</h2>
      <p className="mt-4 max-w-2xl text-sm text-slate-400">
        Rapid barcode scanning, dynamic discounts, split payments, and offline bill hold/resume workflows are designed for high-volume retail counters.
      </p>
      <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <p className="text-sm text-slate-300">Current basket</p>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            <div className="flex items-center justify-between rounded-2xl bg-slate-800/70 px-3 py-2">
              <span>Classic Denim Jacket</span>
              <span>₹3,200</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-slate-800/70 px-3 py-2">
              <span>Silk Shirt - Navy</span>
              <span>₹1,860</span>
            </div>
          </div>
        </div>
        <div className="rounded-3xl border border-cyan-400/20 bg-cyan-500/10 p-5">
          <p className="text-sm text-cyan-200">Payment split</p>
          <div className="mt-4 space-y-3 text-sm text-slate-200">
            <div className="flex items-center justify-between"><span>Cash</span><span>₹2,000</span></div>
            <div className="flex items-center justify-between"><span>UPI</span><span>₹2,600</span></div>
            <div className="flex items-center justify-between"><span>Wallet</span><span>₹460</span></div>
          </div>
        </div>
      </div>
    </div>
  )
}
