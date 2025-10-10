# Envira - Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies

```bash
npm install
```

This installs all required packages for both frontend and backend.

### 2. Start the Application

```bash
npm run dev
```

This command starts both servers concurrently:
- **Frontend**: http://localhost:5173 (Vite dev server)
- **Backend**: http://localhost:3000 (Express API server)

### 3. Open Your Browser

Navigate to: **http://localhost:5173**

You should see the Envira dashboard with:
- ✅ 6 KPI cards (CO₂, Energy, Renewables, Water, Waste, ESG)
- ✅ Energy consumption charts
- ✅ Facilities performance table
- ✅ Sustainability metrics and targets
- ✅ Sidebar navigation (collapses on mobile)
- ✅ Notification panel with alerts
- ✅ Profile menu with theme & language switcher
- ✅ AI Chatbot (bottom-right floating button)

## 📱 Navigate the Dashboard

### Sidebar Navigation (Left)
The application has 6 main sections accessible from the sidebar:

1. **Overview** - High-level KPIs and energy trends
2. **Energy** - Detailed energy consumption and breakdown
3. **Facilities** - Performance rankings by location
4. **Sustainability** - Carbon emissions, ESG scores, and targets
5. **Reports** - Generate and download reports (coming soon)
6. **Settings** - Configure your control tower (coming soon)

**Mobile**: Tap the hamburger menu (☰) in the top-left to open the sidebar.

### Top Bar Features

- **🔔 Notifications**: Click the bell icon to see alerts and updates
- **👤 Profile Menu**: Click your avatar to:
  - Toggle dark mode 🌓
  - Change language (English, Français, العربية) 🌍
  - Access profile and settings
  - Logout

### AI Chatbot 🤖

Click the green floating button (💬) in the bottom-right corner to chat with the AI assistant.

**Try asking:**
- "What are our current emissions?"
- "How can we improve energy efficiency?"
- "Compare Berlin and Mumbai facilities"
- "Show me our ESG score breakdown"

## 🔄 Refresh Data

Click the **Refresh** button in the top-right to reload all metrics from the API.

## 🛠️ Troubleshooting

### Port Already in Use

**Backend (Port 3000):**
```bash
# macOS/Linux
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Frontend (Port 5173):**
```bash
# macOS/Linux
lsof -ti:5173 | xargs kill -9

# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### Module Not Found

```bash
rm -rf node_modules package-lock.json
npm install
```

### API Connection Issues

1. Make sure backend is running on port 3000
2. Check console for errors
3. Verify proxy settings in `vite.config.ts`

## 🧪 Test API Endpoints

```bash
# Health check
curl http://localhost:3000/health

# Dashboard data
curl http://localhost:3000/api/dashboard/overview

# Energy trends
curl http://localhost:3000/api/energy/trends

# Facilities
curl http://localhost:3000/api/facilities/performance

# Sustainability metrics
curl http://localhost:3000/api/sustainability/metrics
```

## 📦 Production Build

```bash
# Build frontend
npm run build

# Start production server
npm start
```

## 🔗 Next Steps

1. **Customize Data**: Edit `server/data/mockData.js` to match your metrics
2. **Add Features**: Create new components in `src/components/`
3. **Integrate Database**: Replace mock data with Databricks SQL queries
4. **Deploy**: Follow deployment guide in README.md

## 💡 Pro Tips

- Use the **Refresh** button to see data updates
- Hover over charts for detailed tooltips
- Click facility names to see detailed metrics
- Check console for any API errors
- Responsive design works on mobile and tablet

## 🐛 Common Issues

**Blank Screen?**
- Check browser console (F12)
- Verify backend is running
- Clear browser cache

**Charts Not Showing?**
- Ensure Recharts is installed
- Check data structure in mockData.js
- Verify API responses

**TypeScript Errors?**
- Run `npm run build` to check for type errors
- Verify all types are properly imported

---

**Need Help?** Check the full README.md for detailed documentation.

**Ready to Deploy?** See deployment section in README.md.

Enjoy building with Envira! 🌱
