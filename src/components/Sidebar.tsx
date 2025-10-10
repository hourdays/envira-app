import { BarChart3, Leaf, Building2, Target, FileText, Settings, Menu, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils'

interface SidebarProps {
  activeTab: string
  onTabChange: (tab: string) => void
  isOpen: boolean
  onToggle: () => void
}

export default function Sidebar({ activeTab, onTabChange, isOpen, onToggle }: SidebarProps) {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.language === 'ar'

  const menuItems = [
    { id: 'overview', icon: BarChart3, label: t('overview') },
    { id: 'energy', icon: Leaf, label: t('energy') },
    { id: 'facilities', icon: Building2, label: t('facilities') },
    { id: 'sustainability', icon: Target, label: t('sustainability') },
    { id: 'reports', icon: FileText, label: t('reports') },
    { id: 'settings', icon: Settings, label: t('settings') },
  ]

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={onToggle}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity"
        />
      )}

      {/* Mobile Menu Button */}
      <button
        onClick={onToggle}
        className={cn(
          "lg:hidden fixed top-4 z-50 p-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg",
          isRTL ? "right-4" : "left-4"
        )}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-gray-700 dark:text-gray-300" />
        ) : (
          <Menu className="w-6 h-6 text-gray-700 dark:text-gray-300" />
        )}
      </button>

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 h-full w-64 bg-white dark:bg-gray-900 z-50 flex flex-col transition-transform duration-300',
          isRTL ? 'right-0 border-l border-gray-200 dark:border-gray-700' : 'left-0 border-r border-gray-200 dark:border-gray-700',
          isRTL 
            ? (isOpen ? 'translate-x-0' : 'translate-x-full')
            : (isOpen ? 'translate-x-0' : '-translate-x-full'),
          'lg:translate-x-0 lg:static'
        )}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">Envira</h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">{t('controlTower')}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <ul className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = activeTab === item.id
              return (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      onTabChange(item.id)
                      if (window.innerWidth < 1024) {
                        onToggle()
                      }
                    }}
                    className={cn(
                      'w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all',
                      'hover:bg-gray-100 dark:hover:bg-gray-800',
                      isActive && 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400'
                    )}
                  >
                    <Icon className={cn('w-5 h-5', isActive ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400')} />
                    <span className={cn('font-medium', isActive ? 'text-green-600 dark:text-green-400' : 'text-gray-700 dark:text-gray-300')}>
                      {item.label}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
            v1.0.0 · 2025
          </p>
        </div>
      </aside>
    </>
  )
}
