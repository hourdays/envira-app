# Envira Installation Guide

Complete guide to installing and running Envira v2.0 with all new features.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher (comes with Node.js)
- **Git**: For cloning the repository

### Check Your Versions

```bash
node --version   # Should be v18.0.0 or higher
npm --version    # Should be v9.0.0 or higher
```

---

## 🚀 Installation Steps

### Step 1: Navigate to Project Directory

```bash
cd /Users/hugues.journeau/Documents/CODE/envira
```

### Step 2: Install Dependencies

This will install all required packages for both frontend and backend:

```bash
npm install
```

**What gets installed:**

**Frontend:**
- react & react-dom (18.2.0)
- react-i18next (13.5.0) - Multi-language support
- i18next (23.7.6) - Internationalization
- framer-motion (10.16.16) - Smooth animations
- recharts (2.10.3) - Charts
- lucide-react (0.294.0) - Icons
- tailwind-merge & clsx - Styling utilities

**Backend:**
- express (4.18.2) - API server
- cors (2.8.5) - CORS support

**Development:**
- vite (5.0.8) - Build tool
- typescript (5.3.3) - Type checking
- tailwindcss (3.3.6) - CSS framework
- concurrently (8.2.2) - Run multiple processes

### Step 3: Verify Installation

Check that `node_modules` directory was created:

```bash
ls -la node_modules | head
```

You should see hundreds of packages installed.

---

## 🏃 Running the Application

### Option 1: Run Both Servers Together (Recommended)

```bash
npm run dev
```

This starts:
- **Frontend** on http://localhost:5173 (Vite dev server)
- **Backend** on http://localhost:3000 (Express API)

You should see output like:
```
[0] 
[0]   VITE v5.0.8  ready in 523 ms
[0] 
[0]   ➜  Local:   http://localhost:5173/
[1] 🌱 Envira API server running on http://localhost:3000
```

### Option 2: Run Servers Separately

**Terminal 1 - Backend:**
```bash
npm run dev:backend
```

**Terminal 2 - Frontend:**
```bash
npm run dev:frontend
```

### Option 3: Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

---

## 🌐 Accessing the Application

Once running, open your browser and navigate to:

**http://localhost:5173**

You should see:
- ✅ Envira dashboard loading screen
- ✅ Sidebar on the left (desktop) or hamburger menu (mobile)
- ✅ KPI cards displaying metrics
- ✅ Charts and tables
- ✅ Notification bell icon
- ✅ Profile menu with avatar
- ✅ Chatbot floating button (bottom-right)

---

## 🎨 Testing New Features

### 1. Dark Mode
1. Click your profile avatar (top-right)
2. Toggle "Dark Mode" switch
3. Verify UI switches to dark theme
4. Refresh page - theme should persist

### 2. Language Switching
1. Click your profile avatar
2. Select "Language"
3. Choose "Français" or "العربية"
4. Verify UI text changes
5. Arabic should display right-to-left

### 3. Sidebar Navigation
1. **Desktop**: Sidebar should be always visible on left
2. **Mobile**: Resize browser or use mobile device
   - Click hamburger menu (☰) to open sidebar
   - Sidebar should slide in from left
   - Click outside to close

### 4. Notifications
1. Click bell icon (🔔) in header
2. Should show 2-4 unread notifications
3. Click a notification to mark as read
4. Badge count should update
5. Try "Mark all as read"

### 5. Chatbot
1. Click green floating button (💬) bottom-right
2. Chat window should open
3. Type: "What are our current emissions?"
4. AI should respond with data
5. Try other queries:
   - "Compare facilities"
   - "Show renewable energy progress"
   - "Energy efficiency tips"

---

## 🔧 Troubleshooting

### Problem: Port Already in Use

**Error:**
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solution:**

**macOS/Linux:**
```bash
# Find process using port 3000
lsof -ti:3000

# Kill the process
lsof -ti:3000 | xargs kill -9

# Or for port 5173
lsof -ti:5173 | xargs kill -9
```

**Windows:**
```powershell
# Find process
netstat -ano | findstr :3000

# Kill process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

### Problem: Module Not Found

**Error:**
```
Cannot find module 'framer-motion'
```

**Solution:**
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### Problem: TypeScript Errors

**Error:**
```
Type error: Cannot find module '@/lib/utils'
```

**Solution:**
```bash
# Rebuild TypeScript
npm run build
```

### Problem: Vite HMR Not Working

**Error:**
Hot Module Replacement not updating

**Solution:**
```bash
# Stop dev server (Ctrl+C)
# Clear Vite cache
rm -rf node_modules/.vite

# Restart
npm run dev
```

### Problem: API Connection Failed

**Error:**
```
Failed to fetch dashboard data
```

**Solution:**
1. Verify backend is running on port 3000
2. Check console for CORS errors
3. Ensure proxy is configured in `vite.config.ts`
4. Try accessing API directly: http://localhost:3000/health

### Problem: Dark Mode Not Working

**Issue:** Theme doesn't switch

**Solution:**
1. Check browser console for errors
2. Verify localStorage access is allowed
3. Clear browser cache
4. Check ThemeProvider wraps App component

### Problem: Language Not Changing

**Issue:** UI stays in English

**Solution:**
1. Check browser console for i18n errors
2. Verify translation keys exist in `src/i18n/config.ts`
3. Clear localStorage: `localStorage.clear()`
4. Hard refresh: Ctrl+Shift+R (or Cmd+Shift+R on Mac)

---

## 📱 Mobile Testing

### Using Browser DevTools

1. Open Chrome/Edge DevTools (F12)
2. Click "Toggle device toolbar" (Ctrl+Shift+M)
3. Select device (iPhone, iPad, etc.)
4. Test responsive features:
   - Sidebar hamburger menu
   - Chatbot on small screens
   - Touch interactions
   - Scrolling behavior

### Using Real Device

1. Find your local IP:
   ```bash
   # macOS/Linux
   ifconfig | grep "inet "
   
   # Windows
   ipconfig
   ```

2. Update Vite config to allow network access:
   ```typescript
   // vite.config.ts
   server: {
     host: true,
     port: 5173,
   }
   ```

3. Access from mobile device:
   ```
   http://YOUR_LOCAL_IP:5173
   ```

---

## 🔐 Environment Configuration (Optional)

Create a `.env` file for custom configuration:

```bash
cp .env.example .env
```

Edit `.env`:
```env
# API Configuration
VITE_API_BASE_URL=http://localhost:3000

# Backend Port
PORT=3000

# Node Environment
NODE_ENV=development

# Theme (optional)
VITE_DEFAULT_THEME=light

# Language (optional)
VITE_DEFAULT_LANGUAGE=en

# Features (optional)
VITE_CHATBOT_ENABLED=true
```

---

## 🧹 Cleanup Commands

### Clear Cache
```bash
# Clear npm cache
npm cache clean --force

# Clear Vite cache
rm -rf node_modules/.vite

# Clear build artifacts
rm -rf dist
```

### Fresh Install
```bash
# Remove everything and reinstall
rm -rf node_modules package-lock.json dist
npm install
npm run dev
```

---

## 📊 Verify Installation Checklist

- [ ] Node.js v18+ installed
- [ ] npm install completed without errors
- [ ] Backend starts on port 3000
- [ ] Frontend starts on port 5173
- [ ] Dashboard loads in browser
- [ ] Sidebar navigation works
- [ ] Dark mode toggles correctly
- [ ] Language switching works (EN, FR, AR)
- [ ] Notifications panel opens
- [ ] Profile menu displays
- [ ] Chatbot responds to queries
- [ ] All charts render correctly
- [ ] No console errors
- [ ] Mobile responsive (test with DevTools)

---

## 🆘 Getting Help

If you encounter issues:

1. **Check Console**: Browser DevTools (F12) → Console tab
2. **Check Terminal**: Look for error messages in terminal
3. **Check Documentation**:
   - README.md - Project overview
   - FEATURES.md - Feature details
   - QUICKSTART.md - Quick guide
   - DATABRICKS_INTEGRATION.md - Integration guide
4. **Common Issues**: See Troubleshooting section above

---

## 🎓 Next Steps

Once installed successfully:

1. **Explore Features**: Try all new features (dark mode, languages, chatbot)
2. **Customize Data**: Edit `server/data/mockData.js` for your data
3. **Add Translations**: Add more languages in `src/i18n/config.ts`
4. **Integrate Databricks**: Follow `DATABRICKS_INTEGRATION.md`
5. **Deploy**: See deployment section in README.md

---

## 🚀 Development Workflow

### Making Changes

1. **Frontend Changes**: Edit files in `src/`, Vite HMR updates automatically
2. **Backend Changes**: Edit files in `server/`, server restarts automatically (--watch flag)
3. **Styling**: Tailwind classes apply instantly with HMR

### Building for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview

# Or start production server
npm start
```

### Code Quality

```bash
# Type checking
npx tsc --noEmit

# Check for issues
npm run build
```

---

## 📦 What's Installed

### Directory Structure After Installation

```
envira/
├── node_modules/          # 📦 All dependencies (1000+ packages)
├── dist/                  # 🏗️ Production build (after npm run build)
├── src/                   # ⚛️ React source code
│   ├── components/        # UI components
│   ├── contexts/          # React contexts (Theme)
│   ├── i18n/             # Translations
│   ├── services/          # API calls
│   └── types/            # TypeScript types
├── server/               # 🚀 Express backend
│   └── data/             # Mock data
├── public/               # Static assets
├── package.json          # Dependencies manifest
├── vite.config.ts       # Vite configuration
├── tailwind.config.js   # Tailwind CSS config
└── tsconfig.json        # TypeScript config
```

### Package Sizes

- **Total node_modules**: ~300MB
- **Production build**: ~500KB (gzipped)
- **Development**: HMR, source maps enabled

---

**🎉 Congratulations! You're ready to use Envira 2.0**

Enjoy your sustainability control tower! 🌱









