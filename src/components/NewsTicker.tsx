import { useEffect, useState, useMemo, useRef, useCallback } from 'react'
import { Newspaper } from 'lucide-react'
import { useTranslation } from 'react-i18next'

interface NewsArticle {
  title: string
  source: string
  url?: string
  publishedAt?: string
}

interface NewsItem {
  id: number
  title: string
  source: string
  category: 'sustainability' | 'energy' | 'veolia' | 'climate'
  url?: string
  language?: 'en' | 'fr' | 'ar'
}

// Mock news headlines - these could be fetched from an RSS feed or news API
const mockNewsEnglish: NewsItem[] = [
  {
    id: 1,
    title: 'Veolia announces new circular economy initiative across 40 countries',
    source: 'Reuters',
    category: 'veolia',
  },
  {
    id: 2,
    title: 'Global renewable energy capacity reaches record 3,870 GW in 2024',
    source: 'IEA',
    category: 'energy',
  },
  {
    id: 3,
    title: 'EU carbon emissions fall 8.3% as green transition accelerates',
    source: 'Bloomberg',
    category: 'sustainability',
  },
  {
    id: 4,
    title: 'Solar panel efficiency breakthrough promises 30% cost reduction',
    source: 'Nature Energy',
    category: 'energy',
  },
  {
    id: 5,
    title: 'Veolia partners with major tech companies for e-waste recycling program',
    source: 'Business Wire',
    category: 'veolia',
  },
  {
    id: 6,
    title: 'UN report: Net-zero commitments now cover 90% of global emissions',
    source: 'UN Climate',
    category: 'climate',
  },
  {
    id: 7,
    title: 'Battery storage capacity to triple by 2030, enabling grid stability',
    source: 'Energy Storage News',
    category: 'energy',
  },
  {
    id: 8,
    title: 'Corporate ESG investments reach $35 trillion globally in 2024',
    source: 'Financial Times',
    category: 'sustainability',
  },
]

const mockNewsFrench: NewsItem[] = [
  {
    id: 1,
    title: 'Veolia annonce une nouvelle initiative d\'économie circulaire dans 40 pays',
    source: 'Les Échos',
    category: 'veolia',
  },
  {
    id: 2,
    title: 'La capacité énergétique renouvelable mondiale atteint 3 870 GW en 2024',
    source: 'AIE',
    category: 'energy',
  },
  {
    id: 3,
    title: 'Les émissions de carbone de l\'UE chutent de 8,3% avec la transition verte',
    source: 'Le Monde',
    category: 'sustainability',
  },
  {
    id: 4,
    title: 'Percée dans l\'efficacité des panneaux solaires: réduction de coût de 30%',
    source: 'Nature Energy',
    category: 'energy',
  },
  {
    id: 5,
    title: 'Veolia s\'associe à des géants technologiques pour le recyclage électronique',
    source: 'AFP',
    category: 'veolia',
  },
  {
    id: 6,
    title: 'Les engagements zéro émission couvrent maintenant 90% des émissions mondiales',
    source: 'ONU Climat',
    category: 'climate',
  },
  {
    id: 7,
    title: 'La capacité de stockage par batterie triplera d\'ici 2030',
    source: 'Usine Nouvelle',
    category: 'energy',
  },
  {
    id: 8,
    title: 'Les investissements ESG atteignent 35 billions de dollars en 2024',
    source: 'Financial Times',
    category: 'sustainability',
  },
]

const mockNewsArabic: NewsItem[] = [
  {
    id: 1,
    title: 'الإمارات تطلق أكبر مشروع للطاقة الشمسية في الشرق الأوسط بقدرة 5 جيجاوات',
    source: 'الخليج',
    category: 'energy',
  },
  {
    id: 2,
    title: 'السعودية تستثمر 50 مليار دولار في مشاريع الهيدروجين الأخضر',
    source: 'العربية',
    category: 'energy',
  },
  {
    id: 3,
    title: 'مصر توقع اتفاقية مع فيوليا لإدارة النفايات في القاهرة الكبرى',
    source: 'الأهرام',
    category: 'veolia',
  },
  {
    id: 4,
    title: 'قطر تحقق هدف خفض الانبعاثات الكربونية بنسبة 25٪ قبل الموعد المحدد',
    source: 'الجزيرة',
    category: 'climate',
  },
  {
    id: 5,
    title: 'المغرب يتصدر إفريقيا في إنتاج الطاقة المتجددة بنسبة 37٪',
    source: 'هسبريس',
    category: 'sustainability',
  },
  {
    id: 6,
    title: 'الأردن يفتتح محطة رياح عملاقة بطاقة 100 ميجاوات في معان',
    source: 'الغد',
    category: 'energy',
  },
  {
    id: 7,
    title: 'تونس تطلق برنامجاً وطنياً لتدوير 80٪ من النفايات البلاستيكية',
    source: 'الصباح',
    category: 'sustainability',
  },
  {
    id: 8,
    title: 'الكويت توقع شراكة استراتيجية مع فيوليا لتحلية المياه المستدامة',
    source: 'الراي',
    category: 'veolia',
  },
]

export default function NewsTicker() {
  const { t, i18n } = useTranslation()
  const [isPaused, setIsPaused] = useState(false)
  
  // Select news based on current language (fallback)
  const getNewsForLanguage = () => {
    switch (i18n.language) {
      case 'ar':
        return mockNewsArabic
      case 'fr':
        return mockNewsFrench
      default:
        return mockNewsEnglish
    }
  }
  
  // Initialize with the correct language's news immediately
  const [newsItems, setNewsItems] = useState<NewsItem[]>(getNewsForLanguage())
  const [isLoading, setIsLoading] = useState(true)

  // Categorize news based on keywords in title
  const categorizeNews = (title: string): 'sustainability' | 'energy' | 'veolia' | 'climate' => {
    const lowerTitle = title.toLowerCase()
    if (lowerTitle.includes('veolia') || lowerTitle.includes('فيوليا')) return 'veolia'
    if (lowerTitle.includes('energy') || lowerTitle.includes('solar') || lowerTitle.includes('wind') || 
        lowerTitle.includes('renewable') || lowerTitle.includes('طاقة') || lowerTitle.includes('énergie')) return 'energy'
    if (lowerTitle.includes('climate') || lowerTitle.includes('carbon') || lowerTitle.includes('emission') || 
        lowerTitle.includes('مناخ') || lowerTitle.includes('climat')) return 'climate'
    return 'sustainability'
  }

  // Fetch real news from backend
  useEffect(() => {
    const fetchNews = async () => {
      try {
        setIsLoading(true)
        const response = await fetch(`http://localhost:3000/api/news?lang=${i18n.language}`)
        const data = await response.json()
        
            if (data.articles && data.articles.length > 0) {
              // Map API response to NewsItem format (NO truncation - show full headlines)
              const mappedNews: NewsItem[] = data.articles.map((article: NewsArticle, index: number) => ({
                id: index + 1,
                title: article.title,
                source: article.source,
                url: article.url,
                category: categorizeNews(article.title),
                language: i18n.language as 'en' | 'fr' | 'ar'
              }))

              setNewsItems(mappedNews)
            } else {
              // Fallback to language-specific mock news
              setNewsItems(getNewsForLanguage())
            }
      } catch (error) {
        console.error('Error fetching news:', error)
        // Fallback to mock news on error
        setNewsItems(getNewsForLanguage())
      } finally {
        setIsLoading(false)
      }
    }

        fetchNews()
        // Refresh news every 60 minutes (long interval to avoid animation resets)
        const interval = setInterval(fetchNews, 60 * 60 * 1000)
        return () => clearInterval(interval)
  }, [i18n.language])

  // Shuffle news to avoid same categories next to each other - memoized
  const shuffleAndSpreadCategories = useCallback((news: NewsItem[]): NewsItem[] => {
    if (news.length <= 1) return news

    // Group by category
    const byCategory: { [key: string]: NewsItem[] } = {}
    news.forEach(item => {
      if (!byCategory[item.category]) byCategory[item.category] = []
      byCategory[item.category].push(item)
    })

    // Interleave categories
    const result: NewsItem[] = []
    const categories = Object.keys(byCategory)
    let maxLength = Math.max(...Object.values(byCategory).map(arr => arr.length))

    for (let i = 0; i < maxLength; i++) {
      categories.forEach(category => {
        if (byCategory[category][i]) {
          result.push(byCategory[category][i])
        }
      })
    }
    
    return result
  }, [])
  
  // Memoize baseNews so it doesn't create new reference every render
  const baseNews = useMemo(() => {
    return newsItems
  }, [newsItems])
  
  // Memoize displayNews to prevent constant re-renders
  const displayNews = useMemo(() => {
    return shuffleAndSpreadCategories(baseNews)
  }, [baseNews, shuffleAndSpreadCategories])

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'veolia':
        return 'text-blue-600'
      case 'energy':
        return 'text-yellow-600'
      case 'sustainability':
        return 'text-green-600'
      case 'climate':
        return 'text-orange-600'
      default:
        return 'text-gray-600'
    }
  }

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case 'veolia':
        return 'bg-blue-100 text-blue-700'
      case 'energy':
        return 'bg-yellow-100 text-yellow-700'
      case 'sustainability':
        return 'bg-green-100 text-green-700'
      case 'climate':
        return 'bg-orange-100 text-orange-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  // Check if current language is RTL
  const isRTL = i18n.language === 'ar'

  // Translate category names
  const getCategoryLabel = (category: string) => {
    // Map category keys to translation keys (using category-specific keys)
    const categoryMap: Record<string, string> = {
      'veolia': 'categoryVeolia',
      'energy': 'categoryEnergy',
      'sustainability': 'categorySustainability',
      'climate': 'categoryClimate',
    }
    const key = categoryMap[category] || category
    return t(key)
  }

  return (
    <div className="overflow-hidden w-full flex items-center">
      <div className="flex items-center gap-3 w-full">
        {/* News Icon */}
        <div className={`flex items-center gap-2 flex-shrink-0 ${
          isRTL 
            ? 'pl-3 border-l border-gray-300 dark:border-gray-600' 
            : 'pr-3 border-r border-gray-300 dark:border-gray-600'
        }`}>
          <Newspaper className="w-4 h-4 text-green-600 dark:text-green-400" />
          <span className="text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide hidden md:inline">
            {t('news')}
          </span>
        </div>

        {/* Scrolling News Container */}
        <div 
          className="flex-1 overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div 
            className={`inline-flex items-center ${isRTL ? 'gap-6' : 'gap-8'} ${isRTL ? 'ticker-scroll-rtl' : 'ticker-scroll'} ${isPaused ? 'ticker-paused' : ''}`}
            style={{ whiteSpace: 'nowrap' }}
          >
            {/* Duplicate news items 2x for seamless loop */}
            {[...displayNews, ...displayNews].map((item, index) => (
              <a
                key={`${item.id}-${index}`}
                href={item.url || '#'}
                target={item.url ? '_blank' : '_self'}
                rel="noopener noreferrer"
                className={`inline-flex items-center ${isRTL ? 'gap-3' : 'gap-2'} flex-shrink-0 hover:opacity-75 transition-opacity`}
              >
                <span className={`px-2 py-0.5 rounded text-xs font-medium whitespace-nowrap ${getCategoryBadge(item.category)}`}>
                  {getCategoryLabel(item.category)}
                </span>
                <span className={`text-sm text-gray-800 dark:text-gray-200 whitespace-nowrap font-medium ${isRTL ? 'text-base' : ''}`}>
                  {item.title}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap hidden md:inline">
                  • {item.source}
                </span>
                <div className={`w-px h-4 bg-gray-300 dark:bg-gray-600 ${isRTL ? 'mx-1' : ''}`}></div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
