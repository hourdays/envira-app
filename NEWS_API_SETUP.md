# 📰 Real News Headlines Setup

The Envira dashboard includes a **live news ticker** that displays real-time headlines about sustainability, renewable energy, climate, and Veolia from around the world.

## 🎯 Features

- **Real-time news** from NewsAPI.org
- **Multi-language support**: English, Arabic, and French headlines
- **Auto-categorization**: News is automatically tagged as Energy, Climate, Sustainability, or Veolia
- **Clickable headlines**: Links open news articles in new tabs
- **Auto-refresh**: News updates every 10 minutes
- **Fallback**: Gracefully falls back to curated mock news if API is unavailable

## 🚀 Setup Instructions

### Step 1: Get Your Free API Key

1. Visit [NewsAPI.org](https://newsapi.org/)
2. Click **"Get API Key"** (top right)
3. Sign up for a **free account**:
   - Enter your name and email
   - Choose "Developer" plan (100 requests/day)
   - No credit card required! 🎉
4. Check your email and verify your account
5. Copy your API key from the dashboard

### Step 2: Configure Your Environment

Create a `.env` file in the project root:

```bash
# Create .env file
touch .env
```

Add your API key to the `.env` file:

```env
# News API Key
# Get your free API key from https://newsapi.org/
# Free tier: 100 requests per day
NEWS_API_KEY=your_actual_api_key_here
```

**Important**: Replace `your_actual_api_key_here` with your actual API key!

### Step 3: Restart the Backend

If the server is already running, restart it to load the environment variables:

```bash
# Stop the dev server (Ctrl+C)
# Then restart:
npm run dev
```

## ✅ Verify It's Working

1. Open your browser to `http://localhost:5173`
2. Look at the news ticker in the header
3. You should see **fresh, real headlines** scrolling
4. Click on any headline to open the article in a new tab
5. Switch languages (English/Arabic/French) to see localized news

## 🔍 How It Works

### Backend API (`/api/news`)

```javascript
GET http://localhost:3000/api/news?lang=en
```

Parameters:
- `lang`: Language code (`en`, `ar`, `fr`)

Response:
```json
{
  "articles": [
    {
      "title": "Solar Power Costs Drop 90% in Past Decade",
      "source": "Nature Energy",
      "url": "https://...",
      "publishedAt": "2025-10-09T..."
    }
  ],
  "status": "ok"
}
```

### Search Terms by Language

The API searches for:

- **English**: sustainability, renewable energy, climate, carbon emissions, Veolia
- **French**: durabilité, énergie renouvelable, climat, émissions, Veolia
- **Arabic**: استدامة, طاقة متجددة, مناخ, انبعاثات

### Automatic Categorization

Headlines are automatically categorized by keywords:
- 🔵 **VEOLIA**: Veolia, فيوليا
- 🟡 **ENERGY**: energy, solar, wind, renewable, طاقة, énergie
- 🟠 **CLIMATE**: climate, carbon, emission, مناخ, climat
- 🟢 **SUSTAINABILITY**: All other sustainability topics

## 🆓 Free Tier Limits

NewsAPI free plan includes:
- ✅ 100 requests per day
- ✅ Multi-language support
- ✅ Real-time news
- ✅ No credit card required

**Rate limiting**: The app fetches news every 10 minutes, so you'll use ~144 requests per day if running 24/7. For typical development (8 hours), you'll only use ~48 requests.

## 🛡️ Fallback Mode

If the API key is missing or the API is down, the ticker automatically shows curated mock news:
- High-quality sustainability headlines
- Language-specific content
- Still fully functional!

## 🔐 Security Notes

- ✅ `.env` is automatically ignored by git (won't be committed)
- ✅ API key stays on the backend (never exposed to frontend)
- ✅ Rate limiting prevents abuse
- ✅ Fallback ensures app always works

## 🎨 Customization

Want to change what news appears? Edit the search terms in `/server/index.js`:

```javascript
const searchTerms = {
  en: 'sustainability OR renewable energy OR climate OR Veolia',
  ar: 'استدامة OR طاقة متجددة OR مناخ',
  fr: 'durabilité OR énergie renouvelable OR climat'
};
```

## 📚 Resources

- [NewsAPI Documentation](https://newsapi.org/docs)
- [NewsAPI Sources](https://newsapi.org/sources) - Browse available news sources
- [NewsAPI Status](https://newsapi.org/status) - Check API status

## ❓ Troubleshooting

### News ticker shows mock headlines

**Solution**: 
1. Check if `.env` file exists in project root
2. Verify `NEWS_API_KEY` is set correctly (no quotes, no spaces)
3. Restart the backend server: `npm run dev`
4. Check backend logs for rate limit message

### "429 Too Many Requests" / Rate Limited

**Solution**: You've exceeded the 100 requests/day limit. Options:
1. **Wait 12-24 hours** for the limit to reset (50 requests every 12 hours)
2. Upgrade to a paid plan ($449/month for unlimited)
3. **Use fallback news** (still looks great! This is intentional design)

### No news appears at all

**Solution**:
1. Open browser DevTools (F12)
2. Check Network tab for `/api/news` request
3. Look for errors in Console
4. Verify backend is running on `http://localhost:3000`

### API key not working

**Solution**:
1. Verify your email address with NewsAPI
2. Check if key has been activated (can take a few minutes)
3. Copy-paste the key directly from NewsAPI dashboard
4. Ensure no extra spaces or characters

---

**Note**: The free NewsAPI tier is perfect for development and demo purposes. For production use with high traffic, consider upgrading or using alternative news sources.

Enjoy your real-time sustainability news feed! 🌱📰


