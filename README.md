# Envira - Sustainability Control Tower 🌱

A full-stack sustainability management platform for tracking and visualizing environmental, social, and governance (ESG) metrics across your organization.

![Envira Dashboard](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![Version](https://img.shields.io/badge/Version-2.0.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![React](https://img.shields.io/badge/React-18-61dafb)
![Node](https://img.shields.io/badge/Node-18+-green)

## 🆕 What's New in v2.0

**Major enhancements** including dark mode, multi-language support, AI chatbot, and much more!

👉 **[See SUMMARY.md for complete v2.0 overview](SUMMARY.md)**

## 🌱 Features

### Core Functionality
- **Real-time Dashboard**: Track key sustainability metrics with live KPI cards
- **Energy Management**: Visualize energy consumption trends and renewable energy sources
- **Facilities Performance**: Monitor and rank facilities by ESG score and efficiency
- **Sustainability Metrics**: Track carbon emissions (Scope 1, 2, 3) and ESG scores
- **Interactive Charts**: Beautiful data visualizations using Recharts
- **Responsive Design**: Modern UI built with Tailwind CSS and shadcn/ui components

### New Enhanced Features ✨
- **🌓 Dark Mode**: Beautiful dark theme with smooth transitions
- **🌍 Multi-Language**: Support for English, French, and Arabic (with RTL)
- **📱 Responsive Sidebar**: Collapsible navigation with mobile hamburger menu
- **🔔 Smart Notifications**: Real-time alerts with unread badges
- **👤 Profile Menu**: Quick access to settings, theme, and language switching
- **🤖 AI Chatbot**: Powered by Databricks Genie for intelligent sustainability insights

> See [FEATURES.md](FEATURES.md) for detailed documentation on all features.

## 🏗️ Tech Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI component library
- **Recharts** - Data visualization
- **Lucide React** - Icons
- **i18next** - Internationalization (i18n)
- **Framer Motion** - Smooth animations

### Backend
- **Express.js** - REST API server
- **Node.js** - Runtime environment
- **CORS** - Cross-origin resource sharing

### Development
- **Concurrently** - Run frontend and backend simultaneously
- **Node Watch** - Auto-reload backend on changes

## 📁 Project Structure

```
envira/
├── src/                          # React frontend
│   ├── components/               # React components
│   │   ├── ui/                   # shadcn/ui components
│   │   │   └── card.tsx
│   │   ├── Dashboard.tsx         # Main dashboard container
│   │   ├── KPICard.tsx          # KPI metric cards
│   │   ├── EnergyChart.tsx      # Energy visualization
│   │   ├── FacilitiesTable.tsx  # Facilities performance table
│   │   └── SustainabilityMetrics.tsx  # Carbon & ESG metrics
│   ├── services/                # API integration
│   │   └── api.ts
│   ├── types/                   # TypeScript definitions
│   │   └── index.ts
│   ├── lib/                     # Utilities
│   │   └── utils.ts
│   ├── App.tsx                  # Root component
│   ├── main.tsx                 # Entry point
│   └── index.css                # Global styles
├── server/                      # Express.js backend
│   ├── data/
│   │   └── mockData.js          # Mock data (ready for Databricks)
│   └── index.js                 # API server
├── index.html                   # HTML entry
├── package.json                 # Dependencies
├── vite.config.ts              # Vite configuration
├── tsconfig.json               # TypeScript config
├── tailwind.config.js          # Tailwind CSS config
└── README.md                   # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Installation

1. **Clone the repository** (or use your current directory)

```bash
cd envira
```

2. **Install dependencies**

```bash
npm install
```

3. **Start the development servers**

```bash
npm run dev
```

This will start:
- Frontend (Vite): http://localhost:5173
- Backend (Express): http://localhost:3000

### Alternative: Run Separately

**Terminal 1 - Backend:**
```bash
npm run dev:backend
```

**Terminal 2 - Frontend:**
```bash
npm run dev:frontend
```

## 📡 API Endpoints

The backend provides the following REST API endpoints:

### Dashboard Overview
```
GET /api/dashboard/overview
```
Returns KPI metrics including CO₂ emissions, energy consumption, renewable energy percentage, water usage, waste recycling rate, and ESG score.

### Energy Trends
```
GET /api/energy/trends
```
Returns time-series energy consumption data and breakdown by source and sector.

### Facilities Performance
```
GET /api/facilities/performance
```
Returns facility rankings with ESG scores, energy efficiency, and carbon emissions.

### Sustainability Metrics
```
GET /api/sustainability/metrics
```
Returns detailed carbon emissions (Scope 1, 2, 3), ESG scores, and progress towards sustainability targets.

### Health Check
```
GET /health
```
Returns server status and timestamp.

## 🗄️ Database Integration (Databricks SQL)

The mock data structure is designed for easy migration to Databricks SQL. Each API endpoint maps to potential SQL queries:

### Example Migration Pattern

**Current (Mock):**
```javascript
export function getDashboardOverview() {
  return { kpis: [...] }
}
```

**Future (Databricks SQL):**
```javascript
import { sql } from '@databricks/sql'

export async function getDashboardOverview() {
  const query = `
    SELECT * FROM dashboard_kpis 
    WHERE date = CURRENT_DATE
  `
  return await sql.query(query)
}
```

### Suggested Databricks Tables

- `dashboard_kpis` - KPI metrics
- `energy_trends` - Time-series energy data
- `facilities_performance` - Facility-level metrics
- `sustainability_metrics` - Carbon and ESG data
- `carbon_emissions_scope` - Scope 1, 2, 3 emissions
- `esg_scores` - Environmental, Social, Governance scores

## 🎨 Customization

### Add a New KPI

1. Add KPI data to `server/data/mockData.js`:
```javascript
{
  id: 'new_kpi',
  label: 'New Metric',
  value: 100,
  unit: 'units',
  change: 5.0,
  changeLabel: 'vs last month',
  trend: 'up',
  target: 120,
}
```

2. The KPICard component will automatically render it.

### Add a New Chart

1. Import Recharts components in your new component:
```tsx
import { LineChart, Line, XAxis, YAxis, ... } from 'recharts'
```

2. Create your chart component and add it to Dashboard.tsx

## 🧪 Testing

### Manual Testing

1. Start the development servers
2. Navigate to http://localhost:5173
3. Test each tab: Overview, Energy, Facilities, Sustainability
4. Verify charts render correctly
5. Check responsive design on different screen sizes

### API Testing

```bash
# Test API endpoints
curl http://localhost:3000/health
curl http://localhost:3000/api/dashboard/overview
curl http://localhost:3000/api/energy/trends
curl http://localhost:3000/api/facilities/performance
curl http://localhost:3000/api/sustainability/metrics
```

## 📦 Production Build

Build the frontend for production:

```bash
npm run build
```

The built files will be in the `dist/` directory.

Start the production server:

```bash
npm start
```

You'll need to serve the frontend separately in production. Options:
- Use a static file server (nginx, Apache)
- Deploy frontend to Vercel/Netlify
- Deploy backend to Railway/Render
- Use Docker containers

## 🔧 Configuration

### Environment Variables (Optional)

Create a `.env` file for custom configuration:

```env
VITE_API_BASE_URL=http://localhost:3000
PORT=3000
NODE_ENV=development
```

### Vite Proxy

The Vite dev server proxies `/api` requests to `http://localhost:3000`. Update in `vite.config.ts` if needed.

## 🌐 Deployment

### Frontend (Vercel/Netlify)

```bash
npm run build
# Deploy dist/ directory
```

### Backend (Railway/Render)

```bash
# Ensure package.json has:
"start": "node server/index.js"
```

Set environment variable: `PORT=3000`

### Full-Stack (Docker)

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000 5173
CMD ["npm", "run", "dev"]
```

## 📊 Data Structure

### KPI Object
```typescript
interface KPI {
  id: string
  label: string
  value: number
  unit: string
  change: number
  changeLabel: string
  trend: 'up' | 'down'
  target: number
}
```

### Facility Object
```typescript
interface Facility {
  id: string
  name: string
  location: string
  esgScore: number
  energyEfficiency: number
  co2Emissions: number
  waterUsage: number
  wasteRecycling: number
  renewableEnergy: number
  status: 'excellent' | 'good' | 'warning' | 'critical'
  alerts: number
}
```

## 🎯 Roadmap

- [x] Dark mode support ✨
- [x] Multi-language support (EN, FR, AR) ✨
- [x] Responsive sidebar navigation ✨
- [x] Notification system ✨
- [x] AI Chatbot (Databricks Genie ready) ✨
- [ ] User authentication
- [ ] Integrate real-time data from Databricks SQL
- [ ] Add data export functionality (CSV, PDF)
- [ ] Implement advanced filtering and search
- [ ] Add comparison views (year-over-year, facility-to-facility)
- [ ] Create mobile app version
- [ ] Add predictive analytics and ML insights
- [ ] Real-time push notifications

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project for your organization's sustainability tracking needs.

## 🙏 Acknowledgments

- Icons by [Lucide](https://lucide.dev/)
- UI components inspired by [shadcn/ui](https://ui.shadcn.com/)
- Charts powered by [Recharts](https://recharts.org/)

## 📞 Support

For questions or support, please open an issue on GitHub.

---

**Built with 💚 for a sustainable future**