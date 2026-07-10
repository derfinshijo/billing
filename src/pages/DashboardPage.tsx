import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, CircleDollarSign, CheckCircle2, PackagePlus, Search, TrendingUp } from 'lucide-react'
import { useMemo, useState } from 'react'
import { metrics, inventoryRows, transactions } from '../data'
import { Badge } from '../components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'

export function DashboardPage() {
  const [inventory, setInventory] = useState(inventoryRows)
  const [orders, setOrders] = useState(transactions)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'Delivered' | 'Paid'>('all')

  const filteredInventory = useMemo(() => {
    return inventory.filter((row) => {
      const value = `${row.name} ${row.color} ${row.size}`.toLowerCase()
      return value.includes(search.toLowerCase())
    })
  }, [inventory, search])

  const filteredOrders = useMemo(() => {
    return orders.filter((row) => (statusFilter === 'all' ? true : row.status === statusFilter))
  }, [orders, statusFilter])

  const lowStockCount = inventory.filter((row) => Number(row.stock) < 80).length

  const reorderLowStock = () => {
    setInventory((prev) => prev.map((row) => (Number(row.stock) < 80 ? { ...row, stock: String(Number(row.stock) + 20) } : row)))
  }

  const advanceOrder = (orderId: string) => {
    setOrders((prev) => prev.map((row) => (row.orderId === orderId ? { ...row, status: row.status === 'Paid' ? 'Delivered' : 'Delivered' } : row)))
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Operations Overview</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Dashboard</h1>
        </div>
        <div className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
          Syncing 6 branches · 98.4% online
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {metrics.map((item, index) => (
          <motion.div key={item.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }}>
            <Card className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.35)]">
              <CardHeader className="p-0">
                <CardTitle className="text-sm font-semibold text-slate-500">{item.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-0 pt-4">
                <div className="text-2xl font-bold tracking-tight text-slate-900">{item.value}</div>
                <div className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                  {item.positive ? <ArrowUpRight size={16} className="text-emerald-600" /> : <ArrowDownRight size={16} className="text-rose-600" />}
                  <span>{item.subtitle}</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 rounded-3xl border border-slate-200 bg-white p-0 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.35)]">
          <CardHeader className="border-b border-slate-100 p-6">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Sales & Inventory Matrix</p>
                <CardTitle className="mt-1 text-xl font-semibold text-slate-900">Stock health overview</CardTitle>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <label className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">
                  <Search size={14} />
                  <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products" className="w-32 bg-transparent outline-none" />
                </label>
                <button onClick={reorderLowStock} className="flex items-center gap-2 rounded-full bg-slate-900 px-3 py-2 text-sm font-medium text-white">
                  <PackagePlus size={14} />
                  Reorder low stock
                </button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-hidden rounded-b-3xl">
              <table className="min-w-full divide-y divide-slate-100 text-sm">
                <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Product Name</th>
                    <th className="px-6 py-4">Size</th>
                    <th className="px-6 py-4">Color</th>
                    <th className="px-6 py-4">Stock Count</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {filteredInventory.map((row) => (
                    <tr key={row.name} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-medium text-slate-900">{row.name}</td>
                      <td className="px-6 py-4 text-slate-600">{row.size}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-slate-600">
                          <span className="inline-block h-2.5 w-2.5 rounded-full bg-slate-900" />
                          {row.color}
                        </div>
                      </td>
                      <td className="px-6 py-4 font-semibold text-slate-900">
                        <div className="flex items-center justify-between gap-3">
                          <span>Stock: {row.stock}</span>
                          {Number(row.stock) < 80 ? <Badge variant="secondary">Low</Badge> : null}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.35)]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Retail Pulse</p>
              <h2 className="mt-1 text-xl font-semibold text-slate-900">Today’s momentum</h2>
            </div>
            <div className="rounded-2xl bg-slate-900 p-2 text-white">
              <CircleDollarSign size={18} />
            </div>
          </div>
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl bg-slate-50 p-4">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>Peak hour</span>
                <span className="font-semibold text-slate-900">12:30 PM</span>
              </div>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>Low stock items</span>
                <span className="font-semibold text-slate-900">{lowStockCount}</span>
              </div>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>Pending approvals</span>
                <span className="font-semibold text-slate-900">{orders.filter((row) => row.status === 'Paid').length}</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Card className="rounded-3xl border border-slate-200 bg-white p-0 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.35)]">
        <CardHeader className="border-b border-slate-100 p-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Sales Transactions Log</p>
              <CardTitle className="mt-1 text-xl font-semibold text-slate-900">Latest orders</CardTitle>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-600">
                <TrendingUp size={16} className="text-emerald-600" />
                24 new this week
              </div>
              <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 p-1">
                {(['all', 'Delivered', 'Paid'] as const).map((filter) => (
                  <button key={filter} onClick={() => setStatusFilter(filter)} className={`rounded-full px-3 py-1 text-sm ${statusFilter === filter ? 'bg-slate-900 text-white' : 'text-slate-600'}`}>
                    {filter === 'all' ? 'All' : filter}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-hidden rounded-b-3xl">
            <table className="min-w-full divide-y divide-slate-100 text-sm">
              <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                <tr>
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">SKU</th>
                  <th className="px-6 py-4">Qty</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {filteredOrders.map((row) => (
                  <tr key={row.orderId} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium text-slate-900">{row.orderId}</td>
                    <td className="px-6 py-4 text-slate-600">{row.date}</td>
                    <td className="px-6 py-4 text-slate-600">{row.sku}</td>
                    <td className="px-6 py-4 text-slate-600">{row.qty}</td>
                    <td className="px-6 py-4">
                      <Badge variant={row.status === 'Delivered' ? 'success' : 'default'}>{row.status}</Badge>
                    </td>
                    <td className="px-6 py-4">
                      <button onClick={() => advanceOrder(row.orderId)} className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-sm font-medium text-emerald-700">
                        <CheckCircle2 size={14} />
                        {row.status === 'Paid' ? 'Approve' : 'Completed'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
