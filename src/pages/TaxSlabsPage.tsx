import { useState } from 'react'
import { Badge } from '../components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'

const initialSlabs = [
  { name: 'Standard GST', rate: '18%', status: 'Active' },
  { name: 'Luxury GST', rate: '28%', status: 'Active' },
  { name: 'Zero Rated', rate: '0%', status: 'Paused' },
]

export function TaxSlabsPage() {
  const [slabs, setSlabs] = useState(initialSlabs)

  const toggleStatus = (name: string) => {
    setSlabs((prev) => prev.map((slab) => (slab.name === name ? { ...slab, status: slab.status === 'Active' ? 'Paused' : 'Active' } : slab)))
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Configuration</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Tax slabs</h1>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.35)]">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Active tax rules</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">{slabs.filter((s) => s.status === 'Active').length}</p>
        </Card>
        <Card className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.35)]">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Pending review</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">2</p>
        </Card>
        <Card className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.35)]">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">GST compliance</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">98.7%</p>
        </Card>
      </div>

      <Card className="rounded-3xl border border-slate-200 bg-white p-0 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.35)]">
        <CardHeader className="border-b border-slate-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Tax configuration</p>
              <CardTitle className="mt-1 text-xl font-semibold text-slate-900">Manage slab availability</CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-hidden rounded-b-3xl">
            <table className="min-w-full divide-y divide-slate-100 text-sm">
              <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                <tr>
                  <th className="px-6 py-4">Slab</th>
                  <th className="px-6 py-4">Rate</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {slabs.map((slab) => (
                  <tr key={slab.name} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium text-slate-900">{slab.name}</td>
                    <td className="px-6 py-4 text-slate-600">{slab.rate}</td>
                    <td className="px-6 py-4">
                      <Badge variant={slab.status === 'Active' ? 'success' : 'default'}>{slab.status}</Badge>
                    </td>
                    <td className="px-6 py-4">
                      <button onClick={() => toggleStatus(slab.name)} className="rounded-full border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700">
                        {slab.status === 'Active' ? 'Pause' : 'Activate'}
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
