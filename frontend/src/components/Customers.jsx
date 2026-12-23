import { useState } from 'react'
import { Search, UserPlus } from 'lucide-react'

const INITIAL_CUSTOMERS = [
  { id: 'CUS-001', name: 'John Doe', email: 'john@example.com', orders: 12, totalSpent: '$1,420', status: 'Active' },
  { id: 'CUS-002', name: 'Jane Smith', email: 'jane@example.com', orders: 8, totalSpent: '$980', status: 'Active' },
  { id: 'CUS-003', name: 'Alex Johnson', email: 'alex@example.com', orders: 5, totalSpent: '$640', status: 'Inactive' },
  { id: 'CUS-004', name: 'Sokha Dara', email: 'sokha@example.com', orders: 19, totalSpent: '$2,310', status: 'VIP' },
]

export default function Customers() {
  const [query, setQuery] = useState('')

  const filtered = INITIAL_CUSTOMERS.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.email.toLowerCase().includes(query.toLowerCase()) ||
      c.id.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Customers</h1>
          <p className="text-sm text-gray-500">Manage customer profiles and purchase history.</p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          <UserPlus size={16} />
          Add Customer
        </button>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <div className="relative mb-4 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search customers..."
            className="w-full rounded-lg border border-gray-200 py-2 pl-9 pr-3 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-gray-50 text-gray-600">
              <tr>
                <th className="p-3">ID</th>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Orders</th>
                <th className="p-3">Total Spent</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((customer) => (
                <tr key={customer.id} className="border-b last:border-b-0">
                  <td className="p-3 font-mono text-xs text-gray-500">{customer.id}</td>
                  <td className="p-3 font-medium text-gray-800">{customer.name}</td>
                  <td className="p-3 text-gray-600">{customer.email}</td>
                  <td className="p-3">{customer.orders}</td>
                  <td className="p-3 font-medium">{customer.totalSpent}</td>
                  <td className="p-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        customer.status === 'VIP'
                          ? 'bg-purple-100 text-purple-700'
                          : customer.status === 'Active'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {customer.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
