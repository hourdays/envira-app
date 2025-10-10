import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { getDashboardOverview, getEnergyTrends, getFacilitiesPerformance, getSustainabilityMetrics } from './data/mockData.js';

dotenv.config();

const app = express();
const PORT = 3000;
const NEWS_API_KEY = process.env.NEWS_API_KEY || '';

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.get('/api/dashboard/overview', (req, res) => {
  try {
    const data = getDashboardOverview();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch dashboard overview' });
  }
});

app.get('/api/energy/trends', (req, res) => {
  try {
    const data = getEnergyTrends();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch energy trends' });
  }
});

app.get('/api/facilities/performance', (req, res) => {
  try {
    const data = getFacilitiesPerformance();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch facilities performance' });
  }
});

app.get('/api/sustainability/metrics', (req, res) => {
  try {
    const data = getSustainabilityMetrics();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch sustainability metrics' });
  }
});

// News endpoint - fetches real headlines
app.get('/api/news', async (req, res) => {
  try {
    const language = req.query.lang || 'en'; // en, ar, fr
    
    if (!NEWS_API_KEY) {
      // Return fallback news if no API key
      return res.json(getFallbackNews(language));
    }

    // Map language codes
    const langMap = { en: 'en', ar: 'ar', fr: 'fr' };
    const newsLang = langMap[language] || 'en';
    
    // Try multiple searches and combine results
    const searches = {
      en: [
        '"renewable energy"',
        '"climate change"',
        '"solar energy"',
        '"wind power"',
        '"carbon emissions"',
        '"sustainability"',
        '"electric vehicles"',
        '"clean energy"',
        '"green technology"'
      ],
      ar: [
        '"طاقة متجددة"',
        '"التغير المناخي"',
        '"الطاقة الشمسية"',
        '"استدامة"',
        '"طاقة نظيفة"'
      ],
      fr: [
        '"énergie renouvelable"',
        '"changement climatique"',
        '"énergie solaire"',
        '"durabilité"',
        '"énergie propre"'
      ]
    };

    const searchList = searches[language] || searches.en;
    let allArticles = [];
    
    // Fetch from multiple search terms to get diverse, relevant news
    // Use more search terms to get 20+ articles
    for (let i = 0; i < Math.min(5, searchList.length); i++) {
      const searchTerm = searchList[i];
      const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(searchTerm)}&language=${newsLang}&sortBy=publishedAt&pageSize=8&apiKey=${NEWS_API_KEY}`;
      
      try {
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.status === 'ok' && data.articles) {
          console.log(`✅ Found ${data.articles.length} articles for "${searchTerm}"`);
          allArticles.push(...data.articles);
        } else if (data.code === 'rateLimited') {
          console.log('⏳ NewsAPI rate limit reached (100/day). Using fallback news.');
          break; // Stop trying other searches
        }
      } catch (err) {
        console.error(`❌ Error fetching for term ${searchTerm}:`, err.message);
      }
    }
    
    if (allArticles.length > 0) {
      console.log(`📊 Total articles fetched: ${allArticles.length}`);
      
      // Filter for relevance (include Arabic keywords)
      const relevantKeywords = [
        'energy', 'solar', 'wind', 'climate', 'carbon', 'emission', 'sustainability', 'renewable', 'green', 'electric', 'environment', 'veolia', 'eco',
        'طاقة', 'شمسية', 'مناخ', 'انبعاث', 'استدامة', 'متجددة', 'كهرباء', 'بيئة',
        'énergie', 'solaire', 'climat', 'émission', 'durabilité', 'renouvelable', 'électrique', 'environnement'
      ];
      const relevantArticles = allArticles.filter(article => {
        const text = (article.title + ' ' + (article.description || '')).toLowerCase();
        return relevantKeywords.some(keyword => text.includes(keyword));
      });
      
      console.log(`✅ Relevant articles after filtering: ${relevantArticles.length}`);
      
      // Remove duplicates
      const seen = new Set();
      const headlines = relevantArticles
        .filter(article => {
          if (!article.title || article.title === '[Removed]') return false;
          if (seen.has(article.title)) return false;
          seen.add(article.title);
          return true;
        })
        .slice(0, 20)
        .map(article => ({
          title: article.title,
          source: article.source.name,
          url: article.url,
          publishedAt: article.publishedAt
        }));
      
      console.log(`📰 Sending ${headlines.length} articles to frontend`);
      res.json({ articles: headlines, status: 'ok' });
    } else {
      console.log('📰 Using curated fallback news');
      res.json(getFallbackNews(language));
    }
  } catch (error) {
    console.error('Error fetching news:', error);
    res.json(getFallbackNews(req.query.lang || 'en'));
  }
});

// Fallback news when API is unavailable
function getFallbackNews(language) {
  const news = {
    en: [
      { title: 'Global Renewable Energy Capacity Reaches New Record High', source: 'Energy Today', url: '#' },
      { title: 'Major Corporations Commit to Net-Zero Emissions by 2030', source: 'Sustainability News', url: '#' },
      { title: 'Solar Power Costs Drop 90% in Past Decade', source: 'Clean Energy Report', url: '#' },
      { title: 'Veolia Announces Expansion of Water Treatment Facilities', source: 'Environmental Times', url: '#' },
      { title: 'Carbon Capture Technology Shows Promising Results', source: 'Climate Tech', url: '#' }
    ],
    ar: [
      { title: 'الإمارات تطلق مشروعاً ضخماً للطاقة الشمسية', source: 'أخبار الطاقة', url: '#' },
      { title: 'السعودية تستثمر في تقنيات الهيدروجين الأخضر', source: 'الاستدامة اليوم', url: '#' },
      { title: 'قمة المناخ تحقق اتفاقيات تاريخية للحد من الانبعاثات', source: 'البيئة والتنمية', url: '#' },
      { title: 'مصر تفتتح محطة جديدة لتحلية المياه بتقنية صديقة للبيئة', source: 'المياه والبيئة', url: '#' },
      { title: 'دول الخليج تتعهد بتحقيق الحياد الكربوني', source: 'أخبار المناخ', url: '#' }
    ],
    fr: [
      { title: 'La France accélère sa transition vers les énergies renouvelables', source: 'Énergie Verte', url: '#' },
      { title: 'Veolia remporte un contrat majeur pour la gestion des déchets', source: 'Environnement Mag', url: '#' },
      { title: 'L\'UE adopte des objectifs climatiques plus ambitieux', source: 'Durabilité Europe', url: '#' },
      { title: 'Innovation dans le stockage de l\'énergie solaire', source: 'Tech Climat', url: '#' },
      { title: 'Paris atteint ses objectifs de réduction des émissions', source: 'Écologie Urbaine', url: '#' }
    ]
  };
  
  return { articles: news[language] || news.en, status: 'fallback' };
}

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🌱 Envira API server running on http://localhost:${PORT}`);
});
