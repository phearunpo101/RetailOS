import { useState } from 'react'
import { Save } from 'lucide-react'

export default function Settings() {
  const [storeName, setStoreName] = useState('RetailOS Flagship Store')
  const [currency, setCurrency] = useState('USD')
  const [taxRate, setTaxRate] = useState('10')
  const [saved, setSaved] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
        <p className="text-sm text-gray-500">Configure store profile, currency, and tax defaults.</p>
      </div>

      <form onSubmit={handleSubmit} className="max-w-xl space-y-5 rounded-xl bg-white p-6 shadow-sm">
        <div>
          <label htmlFor="storeName" className="mb-1.5 block text-sm font-medium text-gray-700">
            Store Name
          </label>
          <input
            id="storeName"
            type="text"
            value={storeName}
            onChange={(e) => setStoreName(e.target.value)}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="currency" className="mb-1.5 block text-sm font-medium text-gray-700">
              Default Currency
            </label>
            <select
              id="currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            >
              <option value="USD">USD ($)</option>
              <option value="KHR">KHR (៛)</option>
              <option value="EUR">EUR (€)</option>
            </select>
          </div>

          <div>
            <label htmlFor="taxRate" className="mb-1.5 block text-sm font-medium text-gray-700">
              Default Tax Rate (%)
            </label>
            <input
              id="taxRate"
              type="number"
              min="0"
              max="100"
              step="0.5"
              value={taxRate}
              onChange={(e) => setTaxRate(e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Save size={16} />
            Save Settings
          </button>
          {saved && <span className="text-sm font-medium text-green-600">Settings saved.</span>}
        </div>
      </form>
    </div>
  )
}
