import { useState } from "react";
import {
    LayoutDashboard,
    Users,
    ShoppingCart,
    Package,
    Settings,
    Menu,
    DollarSign,
    TrendingUp,
} from "lucide-react";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activePage, setActivePage] = useState("Dashboard");

  const menu = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Customers", icon: Users },
    { name: "Orders", icon: ShoppingCart },
    { name: "Products", icon: Package },
    { name: "Settings", icon: Settings },
  ];

    const stats = [
        {
        title: "Total Revenue",
        value: "$24,500",
        icon: DollarSign,
        color: "bg-blue-100 text-blue-600",
    },
    {
        title: "Total Orders",
        value: "1,250",
        icon: ShoppingCart,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Customers",
      value: "850",
      icon: Users,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Growth",
      value: "+12.5%",
      icon: TrendingUp,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  const orders = [
    { id: "#1001", customer: "John Doe", amount: "$250", status: "Completed" },
    { id: "#1002", customer: "Jane Smith", amount: "$120", status: "Pending" },
    { id: "#1003", customer: "Alex Johnson", amount: "$500", status: "Completed" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 text-white
        transition-transform duration-300 md:translate-x-0
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="border-b border-slate-700 p-6">
          <h1 className="text-2xl font-bold">RetailOS</h1>
          <p className="text-sm text-slate-400">Admin Panel</p>
        </div>

        <nav className="space-y-2 p-4">
          {menu.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                onClick={() => {
                  setActivePage(item.name);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition
                ${
                  activePage === item.name
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800"
                }`}
              >
                <Icon size={20} />
                {item.name}
              </button>
            );
          })}
        </nav>
      </aside>

      <main className="min-w-0 flex-1 md:ml-64">
        <header className="flex items-center justify-between border-b bg-white px-6 py-4">
          <div className="flex items-center gap-4">
            <button
              className="md:hidden"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={24} />
            </button>

            <h2 className="text-xl font-semibold">{activePage}</h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-gray-600 sm:block">
              Administrator
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
              A
            </div>
          </div>
        </header>

        <div className="space-y-6 p-6">
          {activePage === "Dashboard" ? (
            <>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">
                  Dashboard Overview
                </h1>
                <p className="text-gray-500">
                  Welcome back! Here's your business overview.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.title}
                      className="rounded-xl bg-white p-6 shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">{stat.title}</p>
                        <div className={`rounded-lg p-3 ${stat.color}`}>
                          <Icon size={22} />
                        </div>
                      </div>

                      <h3 className="mt-4 text-3xl font-bold">
                        {stat.value}
                      </h3>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-xl bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-lg font-semibold">
                  Recent Orders
                </h2>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b bg-gray-50">
                      <tr>
                        <th className="p-4">Order ID</th>
                        <th className="p-4">Customer</th>
                        <th className="p-4">Amount</th>
                        <th className="p-4">Status</th>
                      </tr>
                    </thead>

                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id} className="border-b">
                          <td className="p-4">{order.id}</td>
                          <td className="p-4">{order.customer}</td>
                          <td className="p-4">{order.amount}</td>
                          <td className="p-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-medium ${
                                order.status === "Completed"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-yellow-100 text-yellow-700"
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
          ) : (
            <div className="rounded-xl bg-white p-8 shadow-sm">
              <h2 className="text-xl font-semibold">{activePage}</h2>
              <p className="mt-2 text-gray-500">
                This page is under-development.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}