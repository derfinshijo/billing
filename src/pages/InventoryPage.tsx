export function InventoryPage() {
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-xl shadow-black/20">
      <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Inventory matrix</p>
      <h2 className="mt-2 text-2xl font-semibold text-white">SKU, variant, and branch-aware stock flows</h2>
      <p className="mt-4 text-sm text-slate-400">
        Multi-warehouse routing, damage tracking, FIFO/LIFO valuation logic, and live low-stock alerts are all modeled for apparel retail operations.
      </p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {['M-1024', 'S-774', 'C-991'].map((sku) => (
          <div key={sku} className="rounded-3xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm text-slate-400">SKU</p>
            <p className="mt-2 text-lg font-semibold text-white">{sku}</p>
            <p className="mt-2 text-sm text-slate-400">Available: 64 | Low-stock threshold: 20</p>
          </div>
        ))}
      </div>
    </div>
  )
}
