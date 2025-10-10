import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { ThemeProvider } from './contexts/ThemeContext'
import Dashboard from './components/Dashboard'
import { Leaf } from 'lucide-react'
import './i18n/config'

function App() {
  const { t } = useTranslation()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate initial load
    setTimeout(() => setLoading(false), 500)
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <Leaf className="w-16 h-16 text-green-600 animate-pulse mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">{t('loadingEnvira')}</h2>
        </div>
      </div>
    )
  }

  return (
    <ThemeProvider>
      <Dashboard />
    </ThemeProvider>
  )
}

export default App