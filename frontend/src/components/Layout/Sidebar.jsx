import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  Package,
  Settings,
  X,
} from 'lucide-react'

const MENU_ITEMS = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Customers', icon: Users },
  { name: 'Orders', icon: ShoppingCart },
  { name: 'Products', icon: Package },
  { name: 'Settings', icon: Settings },
]

export default function Sidebar({ activePage, onSelectPage, isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 text-white transition-transform duration-300 md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-700 p-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">RetailOS</h1>
            <p className="text-sm text-slate-400">Admin Panel</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white md:hidden"
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="space-y-2 p-4">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon

            return (
              <button
                key={item.name}
                type="button"
                onClick={() => {
                  onSelectPage(item.name)
                  onClose()
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-medium transition ${
                  activePage === item.name
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Icon size={18} />
                {item.name}
              </button>
            )
          })}
        </nav>
      </aside>
    </>
  )
}
