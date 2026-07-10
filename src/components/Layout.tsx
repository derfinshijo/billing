import { motion } from 'framer-motion'
import { LayoutGrid, Sparkles, UserRound, Clock3 } from 'lucide-react'
import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { navItems } from '../data'

type LayoutProps = {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-[#f8f9fa] text-slate-900 dark:bg-[#0f1115] dark:text-slate-100">
      <aside className="flex w-64 flex-col justify-between border-r border-slate-800 bg-[#1e222b] p-4 text-slate-300">
        <div>
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white">
              <Sparkles size={18} />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-slate-500">Aura</p>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white">Apparel</p>
            </div>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.key}
                to={item.href}
                className={({ isActive }) =>
                  `flex flex-col rounded-xl px-3 py-3 text-left transition ${
                    isActive
                      ? 'bg-slate-800 text-white shadow-sm'
                      : 'text-slate-400 hover:bg-slate-800/70 hover:text-white'
                  }`
                }
              >
                <span className="flex items-center justify-between text-sm font-medium">
                  <span className="flex items-center gap-2">
                    <LayoutGrid size={16} />
                    {item.label}
                  </span>
                  {item.badge ? (
                    <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-300">
                      {item.badge}
                    </span>
                  ) : null}
                </span>
                {item.description ? <span className="mt-1 text-[11px] text-slate-500">{item.description}</span> : null}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="rounded-2xl border border-slate-700 bg-slate-900/80 p-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-slate-100">
              <UserRound size={16} />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">demo-user-123</p>
              <p className="text-xs text-slate-500">User / Shift</p>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2 rounded-xl bg-slate-800/80 px-3 py-2 text-xs text-slate-400">
            <Clock3 size={14} />
            Shift active · 09:30 - 18:30
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
          {children}
        </motion.div>
      </main>
    </div>
  )
}
