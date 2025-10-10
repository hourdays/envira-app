import { User, Settings, LogOut, Moon, Sun, Languages } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '@/contexts/ThemeContext'
import { cn } from '@/lib/utils'

export default function ProfileMenu() {
  const { t, i18n } = useTranslation()
  const { theme, toggleTheme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)
  const [showLanguages, setShowLanguages] = useState(false)
  const isRTL = i18n.language === 'ar'

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  ]

  const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0]

  const changeLanguage = (code: string) => {
    i18n.changeLanguage(code)
    localStorage.setItem('envira-language', code)
    setShowLanguages(false)
    setIsOpen(false)
    
    // Update HTML direction for RTL languages
    document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr'
  }

  return (
    <div className="relative">
      {/* Profile Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors cursor-pointer"
        title="Click to open profile menu"
      >
        <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
          <span className="text-white font-semibold text-sm">HJ</span>
        </div>
        <div className={cn("hidden md:block", isRTL ? "text-right" : "text-left")}>
          <p className="text-sm font-medium text-gray-900 dark:text-white">Hugues J.</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{t('admin')}</p>
        </div>
      </button>

      {/* Profile Dropdown */}
      {isOpen && (
        <>
          <div
            onClick={() => {
              setIsOpen(false)
              setShowLanguages(false)
            }}
            className="fixed inset-0 z-[90]"
          />
          <div className={cn(
            "absolute top-12 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 z-[100] overflow-hidden",
            isRTL ? "left-0" : "right-0"
          )}>
              {/* User Info */}
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <p className="font-semibold text-gray-900 dark:text-white">Hugues J.</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">hugues.j@enova.com</p>
              </div>

              {/* Menu Items */}
              <div className="py-2">
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <User className="w-4 h-4 text-gray-700 dark:text-gray-300" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{t('profile')}</span>
                </button>

                <button
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <Settings className="w-4 h-4 text-gray-700 dark:text-gray-300" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{t('settings')}</span>
                </button>

                {/* Theme Toggle */}
                <button
                  onClick={() => {
                    toggleTheme()
                  }}
                  className="w-full flex items-center justify-between px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {theme === 'dark' ? (
                      <Moon className="w-4 h-4 text-gray-700 dark:text-gray-300" />
                    ) : (
                      <Sun className="w-4 h-4 text-gray-700 dark:text-gray-300" />
                    )}
                    <span className="text-sm text-gray-700 dark:text-gray-300">{t('darkMode')}</span>
                  </div>
                  <div className={cn(
                    'w-10 h-5 rounded-full transition-colors',
                    theme === 'dark' ? 'bg-green-600' : 'bg-gray-300'
                  )}>
                    <div className={cn(
                      'w-4 h-4 rounded-full bg-white transition-transform mt-0.5',
                      theme === 'dark' ? 'translate-x-5' : 'translate-x-0.5'
                    )} />
                  </div>
                </button>

                {/* Language Selector */}
                <button
                  onClick={() => setShowLanguages(!showLanguages)}
                  className="w-full flex items-center justify-between px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Languages className="w-4 h-4 text-gray-700 dark:text-gray-300" />
                    <span className="text-sm text-gray-700 dark:text-gray-300">{t('language')}</span>
                  </div>
                  <span className="text-sm">{currentLanguage.flag}</span>
                </button>

                {/* Language Options */}
                {showLanguages && (
                  <div className="bg-gray-50 dark:bg-gray-900/50 overflow-hidden">
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => changeLanguage(lang.code)}
                          className={cn(
                            'w-full flex items-center justify-between px-8 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors',
                            i18n.language === lang.code && 'bg-green-50 dark:bg-green-900/20'
                          )}
                        >
                          <span className="text-sm text-gray-700 dark:text-gray-300">{lang.name}</span>
                          <span>{lang.flag}</span>
                        </button>
                      ))}
                  </div>
                )}

                <div className="border-t border-gray-200 dark:border-gray-700 my-2"></div>

                <button
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center gap-3 px-4 py-2 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-red-600"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="text-sm">{t('logout')}</span>
                </button>
              </div>
          </div>
        </>
      )}
    </div>
  )
}
