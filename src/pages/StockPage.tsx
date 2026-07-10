import { useEffect, useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { collection, doc, increment, onSnapshot, updateDoc } from 'firebase/firestore'
import { db } from '../config/firebase'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'

interface InventoryItem {
  id: string
  name: string
  size: string
  color: string
  stock: number
  sku: string
}

export function StockPage() {
  const [inventory, setInventory] = useState<InventoryItem[]>([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'inventory'), (snapshot) => {
      const items = snapshot.docs.map((docItem) => ({
        id: docItem.id,
        ...(docItem.data() as Omit<InventoryItem, 'id'>),
      }))
      setInventory(items)
    })

    return () => unsubscribe()
  }, [])

  const filteredInventory = useMemo(() => {
    return inventory.filter((row) => `${row.name} ${row.color} ${row.size} ${row.sku}`.toLowerCase().includes(search.toLowerCase()))
  }, [inventory, search])

  const handleReorder = async (productId: string) => {
    const productRef = doc(db, 'inventory', productId)
    await updateDoc(productRef, { stock: increment(50) })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Inventory</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Stock management</h1>
        </div>
        <label className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 shadow-sm">
          <Search size={14} />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find stock" className="w-36 bg-transparent outline-none" />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.35)]">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Total SKUs</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">{inventory.length}</p>
        </Card>
        <Card className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.35)]">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Low stock</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">{inventory.filter((row) => Number(row.stock) < 80).length}</p>
        </Card>
        <Card className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.35)]">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Branch sync</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">Live</p>
        </Card>
      </div>

      <Card className="rounded-3xl border border-slate-200 bg-white p-0 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.35)]">
        <CardHeader className="border-b border-slate-100 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Stock ledger</p>
              <CardTitle className="mt-1 text-xl font-semibold text-slate-900">Inventory movement</CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-hidden rounded-b-3xl">
            <table className="min-w-full divide-y divide-slate-100 text-sm">
              <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                <tr>
                  <th className="px-6 py-4">Product</th>
                  <th className="px-6 py-4">SKU</th>
                  <th className="px-6 py-4">Size</th>
                  <th className="px-6 py-4">Color</th>
                  <th className="px-6 py-4">Stock</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {filteredInventory.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium text-slate-900">{row.name}</td>
                    <td className="px-6 py-4 text-slate-600">{row.sku}</td>
                    <td className="px-6 py-4 text-slate-600">{row.size}</td>
                    <td className="px-6 py-4 text-slate-600">{row.color}</td>
                    <td className="px-6 py-4 font-semibold text-slate-900">{row.stock}</td>
                    <td className="px-6 py-4">
                      <button onClick={() => handleReorder(row.id)} className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-sm font-medium text-emerald-700">
                        Restock +50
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
