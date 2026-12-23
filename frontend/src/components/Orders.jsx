import { useState } from 'react'

const INITIAL_ORDERS = [
  { id: '#1001', customer: 'John Doe', date: '2026-12-20', items: 3, amount: '$250.00', status: 'Completed' },
  { id: '#1002', customer: 'Jane Smith', date: '2026-12-21', items: 1, amount: '$120.00', status: 'Pending' },
  { id: '#1003', customer: 'Alex Johnson', date: '2026-12-22', items: 5, amount: '$500.00', status: 'Completed' },
  { id: '#1004', customer: 'Sokha Dara', date: '2026-12-23', items: 2, amount: '$178.00', status: 'Cancelled' },
]

const STATUS_FILTERS = ['All', 'Completed', 'Pending', 'Cancelled']

export default function Orders() {
  const [statusFilter, setStatusFilter] = useState('All')

  const filtered =
    statusFilter === 'All'
      ? INITIAL_ORDERS
      : INITIAL_ORDERS.filter((order) => order.status === statusFilter)

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Orders</h1>
          <p className="text-sm text-gray-500">Review and filter recent retail transactions.</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {STATUS_FILTERS.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                statusFilter === status
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-white p-6 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-gray-50 text-gray-600">
              <tr>
                <th className="p-3">Order ID</th>
                <th className="p-3">Customer</th>
                <th className="p-3">Date</th>
                <th className="p-3">Items</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => (
                <tr key={order.id} className="border-b last:border-b-0">
                  <td className="p-3 font-medium text-gray-800">{order.id}</td>
                  <td className="p-3">{order.customer}</td>
                  <td className="p-3 text-gray-500">{order.date}</td>
                  <td className="p-3">{order.items}</td>
                  <td className="p-3 font-medium">{order.amount}</td>
                  <td className="p-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        order.status === 'Completed'
                          ? 'bg-green-100 text-green-700'
                          : order.status === 'Pending'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {order.status}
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
