# Envira - New Features Guide

## 🎨 Enhanced Features

### 1. 🌓 Dark Mode Support

Envira now includes a beautiful dark mode that can be toggled from the profile menu.

**Features:**
- Automatic persistence (saves preference to localStorage)
- Smooth transitions between light and dark themes
- Optimized colors for both modes
- All components fully support dark mode

**Usage:**
- Click on your profile icon in the top right
- Toggle "Dark Mode" switch
- Theme preference is saved automatically

**Implementation:**
```tsx
import { useTheme } from '@/contexts/ThemeContext'

const { theme, toggleTheme } = useTheme()
```

---

### 2. 🌍 Multi-Language Support

Full internationalization (i18n) support for English, French, and Arabic.

**Supported Languages:**
- 🇬🇧 English (en)
- 🇫🇷 Français (fr)
- 🇸🇦 العربية (ar) - with RTL support

**Features:**
- Complete UI translation
- RTL (Right-to-Left) layout for Arabic
- Persistent language selection
- Easy to add more languages

**Usage:**
- Click on your profile icon
- Select "Language" option
- Choose your preferred language
- UI will update instantly

**Adding a New Language:**
```typescript
// In src/i18n/config.ts
const resources = {
  es: {
    translation: {
      overview: 'Vista General',
      // ... add more translations
    }
  }
}
```

---

### 3. 📱 Responsive Sidebar Navigation

Modern sidebar navigation with mobile support.

**Features:**
- Fixed sidebar on desktop (>1024px)
- Hamburger menu on mobile/tablet
- Smooth animations with Framer Motion
- Active state highlighting
- 6 navigation sections: Overview, Energy, Facilities, Sustainability, Reports, Settings

**Desktop Behavior:**
- Always visible on the left
- 256px width
- Shows logo and navigation items

**Mobile Behavior:**
- Hamburger menu button in top-left
- Sidebar slides in from left
- Overlay backdrop when open
- Auto-closes after navigation

---

### 4. 🔔 Notification System

Real-time notification panel with smart alerts.

**Features:**
- Unread count badge
- Four notification types: Info, Warning, Success, Alert
- Mark as read functionality
- "Mark all as read" option
- Timestamp display
- Color-coded notifications

**Notification Types:**
- **Info** (Blue): General information
- **Warning** (Yellow): Attention needed
- **Success** (Green): Positive updates
- **Alert** (Red): Critical issues

**Sample Notifications:**
- Energy usage alerts
- ESG milestone achievements
- Report availability
- Carbon credit reminders

**Adding Notifications:**
```typescript
const notification: Notification = {
  id: 'unique-id',
  type: 'warning',
  title: 'Alert Title',
  message: 'Detailed message...',
  timestamp: '2 hours ago',
  read: false,
}
```

---

### 5. 👤 Profile & Account Menu

Comprehensive profile dropdown with settings.

**Features:**
- User avatar with initials
- Profile information display
- Quick settings access
- Theme toggle (dark mode)
- Language selector
- Logout option

**Menu Options:**
- **Profile**: View/edit profile
- **Settings**: Access settings page
- **Dark Mode**: Toggle theme
- **Language**: Change UI language
- **Logout**: Sign out

---

### 6. 🤖 AI-Powered Chatbot

Intelligent chatbot powered by Databricks Genie framework.

**Features:**
- Floating chat button (bottom-right)
- Real-time conversations
- Context-aware responses
- Smart pattern recognition
- Beautiful chat interface
- Typing indicators

**Capabilities:**
The chatbot can answer questions about:
- Carbon emissions and reduction strategies
- Energy consumption and renewable sources
- Facility performance comparisons
- ESG scores and improvements
- Sustainability targets and progress
- Water usage and conservation
- Waste recycling rates
- Custom reports generation

**Sample Queries:**
```
"What are our current carbon emissions?"
"How can we improve renewable energy usage?"
"Compare Berlin vs Mumbai facilities"
"What's our progress toward carbon neutral target?"
"Generate an ESG compliance report"
```

**Databricks Integration:**
The chatbot is designed to integrate with Databricks Genie API. Replace the mock `generateResponse` function with actual API calls:

```typescript
// Future integration example
const response = await fetch('/api/databricks/genie', {
  method: 'POST',
  body: JSON.stringify({ query: userMessage })
})
```

**Chat Interface:**
- Green gradient header
- Message bubbles (user: green, AI: gray)
- Timestamp on messages
- Input field with send button
- "Powered by Databricks Genie" footer
- Smooth animations

---

## 🎯 Component Architecture

### ThemeContext
```
src/contexts/ThemeContext.tsx
- Manages light/dark theme state
- localStorage persistence
- Global theme provider
```

### i18n Configuration
```
src/i18n/config.ts
- Translation resources for EN, FR, AR
- Language switching logic
- RTL support for Arabic
```

### Components
```
src/components/
├── Sidebar.tsx              # Left navigation
├── NotificationPanel.tsx    # Notification dropdown
├── ProfileMenu.tsx          # User menu with settings
├── Chatbot.tsx             # AI assistant
└── Dashboard.tsx           # Main layout orchestrator
```

---

## 📊 User Experience Improvements

### Performance
- Lazy loading of components
- Optimized animations with Framer Motion
- Efficient state management
- Minimal re-renders

### Accessibility
- Keyboard navigation support
- ARIA labels on interactive elements
- High contrast in both themes
- Screen reader friendly
- RTL language support

### Mobile Optimization
- Responsive breakpoints
- Touch-friendly buttons
- Swipe gestures (sidebar)
- Optimized for small screens

---

## 🔧 Configuration

### Environment Variables

```env
# Theme
VITE_DEFAULT_THEME=light

# Language
VITE_DEFAULT_LANGUAGE=en

# Chatbot
VITE_CHATBOT_ENABLED=true
VITE_DATABRICKS_GENIE_API=your-api-endpoint
```

### Customization

**Colors (tailwind.config.js):**
```js
colors: {
  primary: '#059669', // Green for sustainability theme
  // ... customize as needed
}
```

**Translations (src/i18n/config.ts):**
Add or modify translation strings for any language.

**Sidebar Menu Items:**
Edit `menuItems` array in `Sidebar.tsx` to add/remove sections.

---

## 🚀 Usage Examples

### Using Theme
```tsx
import { useTheme } from '@/contexts/ThemeContext'

function MyComponent() {
  const { theme, toggleTheme } = useTheme()
  
  return (
    <button onClick={toggleTheme}>
      Current theme: {theme}
    </button>
  )
}
```

### Using Translations
```tsx
import { useTranslation } from 'react-i18next'

function MyComponent() {
  const { t, i18n } = useTranslation()
  
  return (
    <div>
      <h1>{t('overview')}</h1>
      <button onClick={() => i18n.changeLanguage('fr')}>
        Français
      </button>
    </div>
  )
}
```

---

## 🎨 Design System

### Color Palette

**Light Mode:**
- Background: White/Gray-50
- Text: Gray-900
- Primary: Green-600
- Accents: Blue, Yellow, Red

**Dark Mode:**
- Background: Gray-900/Gray-800
- Text: Gray-100
- Primary: Green-500
- Accents: Adjusted for dark backgrounds

### Typography
- Headings: Bold, Sans-serif
- Body: Regular, Sans-serif
- Numbers: Tabular figures for alignment

### Spacing
- Consistent 4px/8px grid
- Card padding: 24px
- Section spacing: 24px/32px

---

## 📱 Responsive Breakpoints

```
sm:  640px  - Mobile landscape
md:  768px  - Tablet
lg:  1024px - Desktop (sidebar always visible)
xl:  1280px - Large desktop
2xl: 1536px - Extra large
```

---

## 🔐 Security Considerations

- User data stored in localStorage only
- No sensitive information in chatbot logs
- Sanitized user inputs
- CORS properly configured
- XSS protection in place

---

## 🐛 Troubleshooting

### Dark mode not persisting
- Check localStorage permissions
- Clear browser cache
- Verify ThemeProvider wraps App

### Language not changing
- Ensure i18n is initialized before App loads
- Check translation keys exist
- Verify localStorage access

### Sidebar not responsive
- Check viewport meta tag in HTML
- Verify Tailwind breakpoints
- Test window resize events

### Chatbot not responding
- Check console for errors
- Verify API endpoint (when integrated)
- Test network connectivity

---

## 🎯 Future Enhancements

- [ ] User authentication system
- [ ] Real Databricks Genie API integration
- [ ] Push notifications
- [ ] Voice commands for chatbot
- [ ] More language support (Spanish, German, Chinese)
- [ ] Custom theme builder
- [ ] Offline mode support
- [ ] Mobile app (React Native)

---

## 📚 Resources

- [React i18next Documentation](https://react.i18next.com/)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Tailwind CSS Dark Mode](https://tailwindcss.com/docs/dark-mode)
- [Databricks Genie](https://docs.databricks.com/genie/)

---

**Built with 💚 by the Envira Team**









