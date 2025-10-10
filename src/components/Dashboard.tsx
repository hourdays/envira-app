import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import Sidebar from './Sidebar'
import NotificationPanel from './NotificationPanel'
import ProfileMenu from './ProfileMenu'
import Chatbot from './Chatbot'
import NewsTicker from './NewsTicker'
import KPICard from './KPICard'
import EnergyChart from './EnergyChart'
import FacilitiesTable from './FacilitiesTable'
import SustainabilityMetrics from './SustainabilityMetrics'
import { api } from '@/services/api'
import { RefreshCw } from 'lucide-react'
import type { DashboardOverview, EnergyTrends, FacilitiesPerformance, SustainabilityMetrics as SustainabilityMetricsType } from '@/types'

type Tab = 'overview' | 'energy' | 'facilities' | 'sustainability' | 'reports' | 'settings'

export default function Dashboard() {
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState<Tab>('overview')
  const [loading, setLoading] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [dashboardData, setDashboardData] = useState<DashboardOverview | null>(null)
  const [energyData, setEnergyData] = useState<EnergyTrends | null>(null)
  const [facilitiesData, setFacilitiesData] = useState<FacilitiesPerformance | null>(null)
  const [sustainabilityData, setSustainabilityData] = useState<SustainabilityMetricsType | null>(null)

  const fetchData = async () => {
    setLoading(true)
    try {
      const [overview, energy, facilities, sustainability] = await Promise.all([
        api.getDashboardOverview(),
        api.getEnergyTrends(),
        api.getFacilitiesPerformance(),
        api.getSustainabilityMetrics(),
      ])
      setDashboardData(overview)
      setEnergyData(energy)
      setFacilitiesData(facilities)
      setSustainabilityData(sustainability)
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const renderContent = () => {
    if (loading && !dashboardData) {
      return (
        <div className="flex items-center justify-center h-64">
          <RefreshCw className="w-8 h-8 text-green-600 animate-spin" />
        </div>
      )
    }

    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {t('dashboardOverview')}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {t('dashboardSubtitle')}
              </p>
            </div>
            {dashboardData && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {dashboardData.kpis.map((kpi) => (
                  <KPICard key={kpi.id} kpi={kpi} />
                ))}
              </div>
            )}
            {energyData && (
              <div className="mt-8">
                <EnergyChart data={energyData} />
              </div>
            )}
          </div>
        )

      case 'energy':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {t('energyManagement')}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {t('energySubtitle')}
              </p>
            </div>
            {energyData && <EnergyChart data={energyData} />}
          </div>
        )

      case 'facilities':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {t('facilitiesPerformance')}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {t('facilitiesSubtitle')}
              </p>
            </div>
            {facilitiesData && <FacilitiesTable data={facilitiesData} />}
          </div>
        )

      case 'sustainability':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {t('sustainabilityMetrics')}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {t('sustainabilitySubtitle')}
              </p>
            </div>
            {sustainabilityData && <SustainabilityMetrics data={sustainabilityData} />}
          </div>
        )

      case 'reports':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {t('reports')}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {t('reportsSubtitle')}
              </p>
            </div>
            <div className="bg-white dark:bg-gray-900 rounded-lg p-12 text-center border-2 border-dashed border-gray-300 dark:border-gray-700">
              <p className="text-gray-500 dark:text-gray-400">
                {t('reports')} {t('comingSoon')}
              </p>
            </div>
          </div>
        )

      case 'settings':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {t('settings')}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {t('settingsSubtitle')}
              </p>
            </div>
            <div className="bg-white dark:bg-gray-900 rounded-lg p-12 text-center border-2 border-dashed border-gray-300 dark:border-gray-700">
              <p className="text-gray-500 dark:text-gray-400">
                {t('settings')} {t('comingSoon')}
              </p>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 flex">
      {/* Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab as Tab)}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen lg:ml-0">
        {/* Header */}
        <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-30 shadow-sm">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 gap-4">
              {/* News Ticker in the middle white space */}
              <div className="flex-1 min-w-0 max-w-4xl">
                <NewsTicker />
              </div>
              
              <div className="flex items-center gap-3 flex-shrink-0">
                <button
                  onClick={fetchData}
                  disabled={loading}
                  className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors disabled:opacity-50"
                  title={t('refresh')}
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                  <span className="hidden lg:inline font-mono no-rtl-mirror">
                    {currentTime.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })} {currentTime.toLocaleTimeString('en-GB')}
                  </span>
                </button>
                
                <NotificationPanel />
                <ProfileMenu />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8">
          {renderContent()}
        </main>

        {/* Footer */}
        <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 mt-12">
          <div className="px-4 sm:px-6 lg:px-8 py-6">
            <p className="text-center text-sm text-gray-500 dark:text-gray-400 flex items-center justify-center gap-2 flex-wrap">
              <span>Envira {t('controlTower')} · {t('builtWith')}</span>
              <a
                href="https://www.linkedin.com/in/hourdays/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                title="LinkedIn Profile"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a
                href="https://github.com/hourdays"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
                title="GitHub Profile"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/>
                </svg>
              </a>
              <span>· {t('readyForDatabricks')}</span>
            </p>
          </div>
        </footer>
      </div>

      {/* Chatbot */}
      <Chatbot />
    </div>
  )
}