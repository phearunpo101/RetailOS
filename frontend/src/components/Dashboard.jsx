import { useState } from 'react'
import { DollarSign, ShoppingCart, TrendingUp, Users } from 'lucide-react'
import { useAuth } from '../context/auth'
import Sidebar from './Layout/Sidebar'
import Header from './Layout/Header'
import StatsCard from './Dashboard/StatsCard'
import RevenueChart from './Dashboard/RevenueChart'
import Customers from './Customers'
import Orders from './Orders'
import Products from './Products'
import Settings from './Settings'

const STATS = [
  {
    title: 'Total Revenue',
    value: '$24,500',
    icon: DollarSign,
    color: 'bg-blue-100 text-blue-600',
    subtitle: '+8.2% from last month',
  },
  {
    title: 'Total Orders',
    value: '1,250',
    icon: ShoppingCart,
    color: 'bg-green-100 text-green-600',
    subtitle: '42 orders today',
  },
  {
    title: 'Customers',
    value: '850',
    icon: Users,
    color: 'bg-purple-100 text-purple-600',
    subtitle: '18 new this week',
  },
  {
    title: 'Growth',
    value: '+12.5%',
    icon: TrendingUp,
    color: 'bg-orange-100 text-orange-600',
    subtitle: 'Quarter over quarter',
  },
]

const RECENT_ORDERS = [
  { id: '#1001', customer: 'John Doe', amount: '$250', status: 'Completed' },
  { id: '#1002', customer: 'Jane Smith', amount: '$120', status: 'Pending' },
  { id: '#1003', customer: 'Alex Johnson', amount: '$500', status: 'Completed' },
]

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activePage, setActivePage] = useState('Dashboard')
  const { user, logout } = useAuth()

  const renderContent = () => {
    switch (activePage) {
      case 'Customers':
        return <Customers />
      case 'Orders':
        return <Orders />
      case 'Products':
        return <Products />
      case 'Settings':
        return <Settings />
      default:
        return (
          <>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Dashboard Overview</h1>
              <p className="text-gray-500">Welcome back! Here&apos;s your business overview.</p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {STATS.map((stat) => (
                <StatsCard key={stat.title} {...stat} />
              ))}
            </div>

            <RevenueChart />

            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-lg font-semibold text-gray-800">Recent Orders</h2>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b bg-gray-50 text-gray-600">
                    <tr>
                      <th className="p-4">Order ID</th>
                      <th className="p-4">Customer</th>
                      <th className="p-4">Amount</th>
                      <th className="p-4">Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {RECENT_ORDERS.map((order) => (
                      <tr key={order.id} className="border-b last:border-b-0">
                        <td className="p-4 font-medium">{order.id}</td>
                        <td className="p-4">{order.customer}</td>
                        <td className="p-4">{order.amount}</td>
                        <td className="p-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium ${
                              order.status === 'Completed'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-yellow-100 text-yellow-700'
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
          </>
        )
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar
        activePage={activePage}
        onSelectPage={setActivePage}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="min-w-0 flex-1 md:ml-64">
        <Header
          title={activePage}
          user={user}
          onMenuClick={() => setSidebarOpen(true)}
          onLogout={logout}
        />

        <div className="space-y-6 p-6">{renderContent()}</div>
      </main>
    </div>
  )
}
