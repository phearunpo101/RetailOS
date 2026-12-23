import { useState } from 'react'
import { PackagePlus, Search } from 'lucide-react'

const INITIAL_PRODUCTS = [
  { sku: 'SKU-101', name: 'Wireless Barcode Scanner', category: 'Hardware', price: '$65.00', stock: 34 },
  { sku: 'SKU-102', name: 'Thermal Receipt Printer', category: 'Hardware', price: '$149.00', stock: 8 },
  { sku: 'SKU-103', name: 'POS Cash Drawer', category: 'Hardware', price: '$89.00', stock: 0 },
  { sku: 'SKU-104', name: 'Thermal Paper Roll (50pk)', category: 'Supplies', price: '$29.00', stock: 120 },
]

function getStockBadge(stock) {
  if (stock === 0) return { label: 'Out of Stock', className: 'bg-red-100 text-red-700' }
  if (stock <= 10) return { label: 'Low Stock', className: 'bg-amber-100 text-amber-700' }
  return { label: 'In Stock', className: 'bg-green-100 text-green-700' }
}

export default function Products() {
  const [query, setQuery] = useState('')

  const filtered = INITIAL_PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.sku.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Products</h1>
          <p className="text-sm text-gray-500">Track inventory, SKU pricing, and stock alerts.</p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          <PackagePlus size={16} />
          Add Product
        </button>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <div className="relative mb-4 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by SKU, name, or category..."
            className="w-full rounded-lg border border-gray-200 py-2 pl-9 pr-3 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-gray-50 text-gray-600">
              <tr>
                <th className="p-3">SKU</th>
                <th className="p-3">Product</th>
                <th className="p-3">Category</th>
                <th className="p-3">Price</th>
                <th className="p-3">Stock</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((product) => {
                const badge = getStockBadge(product.stock)
                return (
                  <tr key={product.sku} className="border-b last:border-b-0">
                    <td className="p-3 font-mono text-xs text-gray-500">{product.sku}</td>
                    <td className="p-3 font-medium text-gray-800">{product.name}</td>
                    <td className="p-3 text-gray-600">{product.category}</td>
                    <td className="p-3 font-medium">{product.price}</td>
                    <td className="p-3">{product.stock}</td>
                    <td className="p-3">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${badge.className}`}>
                        {badge.label}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
