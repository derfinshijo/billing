export function SettingsPage() {
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-xl shadow-black/20">
      <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Settings</p>
      <h2 className="mt-2 text-2xl font-semibold text-white">Security and automation configuration</h2>
      <p className="mt-4 text-sm text-slate-400">
        Firebase Auth, Firestore security rules, Cloud Functions, and audit log policies are prepared for enterprise rollout.
      </p>
      <div className="mt-6 space-y-3 text-sm text-slate-300">
        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">Multi-factor authentication and role claim sync</div>
        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">Cloud Functions for invoicing, email, and WhatsApp delivery</div>
        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">Immutable audit trail and backup policy enforcement</div>
      </div>
    </div>
  )
}
