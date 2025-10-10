import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

// Translation resources
const resources = {
  en: {
    translation: {
      // Navigation
      overview: 'Overview',
      energy: 'Energy',
      facilities: 'Facilities',
      sustainability: 'Sustainability',
      reports: 'Reports',
      settings: 'Settings',
      
      // Header
      controlTower: 'Control Tower',
      news: 'News',
      admin: 'Admin',
      notifications: 'Notifications',
      profile: 'Profile',
      account: 'Account',
      logout: 'Logout',
      darkMode: 'Dark Mode',
      language: 'Language',
      markAllAsRead: 'Mark all as read',
      unread: 'unread',
      noNotifications: 'No notifications',
      
      // Dashboard
      dashboardOverview: 'Dashboard Overview',
      dashboardSubtitle: 'Real-time sustainability metrics and key performance indicators',
      energyManagement: 'Energy Management',
      energySubtitle: 'Energy consumption trends and renewable energy breakdown',
      facilitiesPerformance: 'Facilities Performance',
      facilitiesSubtitle: 'Performance rankings and sustainability metrics by facility',
      sustainabilityMetrics: 'Sustainability Metrics',
      sustainabilitySubtitle: 'Carbon emissions, ESG scores, and progress towards sustainability targets',
      reportsSubtitle: 'Generate and download sustainability reports',
      settingsSubtitle: 'Configure your sustainability control tower',
      
      // KPIs
      totalEmissions: 'Total CO₂ Emissions',
      energyConsumption: 'Energy Consumption',
      renewableEnergy: 'Renewable Energy',
      waterUsage: 'Water Usage',
      wasteRecycling: 'Waste Recycling Rate',
      esgScore: 'ESG Score',
      vsLastMonth: 'vs last month',
      vsLastQuarter: 'vs last quarter',
      target: 'Target',
      
      // Charts
      energyTrends: 'Energy Consumption Trends',
      energyTrendsSubtitle: 'Monthly energy consumption and renewable energy percentage',
      energyBySource: 'Energy by Source',
      energyBySourceSubtitle: 'Distribution of energy sources',
      energyBySector: 'Energy by Sector',
      energyBySectorSubtitle: 'Consumption breakdown by business sector',
      
      // Facilities
      facility: 'Facility',
      location: 'Location',
      efficiency: 'Energy Efficiency',
      emissions: 'CO₂ Emissions',
      renewable: 'Renewable %',
      status: 'Status',
      excellent: 'Excellent',
      good: 'Good',
      warning: 'Warning',
      critical: 'Critical',
      
      // Sustainability
      carbonEmissions: 'Carbon Emissions by Scope',
      carbonOffsetsApplied: 'Carbon Offsets Applied',
      netEmissions: 'Net Emissions',
      esgScores: 'ESG Scores',
      overallScore: 'Overall Score',
      environmental: 'Environmental',
      social: 'Social',
      governance: 'Governance',
      sustainabilityTrends: 'Sustainability Trends',
      trendsSubtitle: 'Historical performance and progress towards targets',
      carbonIntensityReduction: 'Carbon Intensity Reduction',
      renewableEnergyAdoption: 'Renewable Energy Adoption',
      carbonNeutralTarget: 'Carbon Neutral Target',
      renewableTarget: '100% Renewable Target',
      targetYear: 'Target Year',
      progress: 'Progress',
      current: 'Current',
      
      // Chatbot
      chatbot: 'Assistant',
      chatbotPlaceholder: 'Ask about sustainability metrics, facilities, or targets...',
      send: 'Send',
      poweredBy: 'Powered by Databricks Genie',
      
      // News Categories (uppercase for badges)
      categoryVeolia: 'VEOLIA',
      categoryEnergy: 'ENERGY',
      categorySustainability: 'SUSTAINABILITY',
      categoryClimate: 'CLIMATE',
      
      // Loading
      loadingEnvira: 'Loading Envira...',
      
      // Units
      tonnes: 'tonnes',
      kwh: 'kWh',
      cubicMeters: 'm³',
      percent: '%',
      
      // Common
      loading: 'Loading',
      error: 'Error',
      refresh: 'Refresh',
      close: 'Close',
      save: 'Save',
      cancel: 'Cancel',
      comingSoon: 'coming soon...',
      activeAlerts: 'active alerts',
      topPerformer: 'Top',
      total: 'Total',
      average: 'Average',
      onTrack: 'on-track',
      pending: 'pending',
      online: 'Online',
      
      // Footer
      builtWith: 'Built with ❤️ by Hugues',
      readyForDatabricks: 'Ready for Databricks SQL integration',
    }
  },
  fr: {
    translation: {
      // Navigation
      overview: 'Vue d\'ensemble',
      energy: 'Énergie',
      facilities: 'Installations',
      sustainability: 'Durabilité',
      reports: 'Rapports',
      settings: 'Paramètres',
      
      // Header
      controlTower: 'Tour de Contrôle',
      news: 'Actualités',
      admin: 'Admin',
      notifications: 'Notifications',
      profile: 'Profil',
      account: 'Compte',
      logout: 'Déconnexion',
      darkMode: 'Mode Sombre',
      language: 'Langue',
      markAllAsRead: 'Tout marquer comme lu',
      unread: 'non lu',
      noNotifications: 'Aucune notification',
      
      // Dashboard
      dashboardOverview: 'Tableau de Bord',
      dashboardSubtitle: 'Métriques de durabilité en temps réel et indicateurs de performance clés',
      energyManagement: 'Gestion de l\'Énergie',
      energySubtitle: 'Tendances de consommation d\'énergie et répartition des énergies renouvelables',
      facilitiesPerformance: 'Performance des Installations',
      facilitiesSubtitle: 'Classements de performance et métriques de durabilité par installation',
      sustainabilityMetrics: 'Métriques de Durabilité',
      sustainabilitySubtitle: 'Émissions de carbone, scores ESG et progrès vers les objectifs de durabilité',
      reportsSubtitle: 'Générer et télécharger des rapports de durabilité',
      settingsSubtitle: 'Configurez votre tour de contrôle de la durabilité',
      
      // KPIs
      totalEmissions: 'Émissions Totales de CO₂',
      energyConsumption: 'Consommation d\'Énergie',
      renewableEnergy: 'Énergie Renouvelable',
      waterUsage: 'Consommation d\'Eau',
      wasteRecycling: 'Taux de Recyclage',
      esgScore: 'Score ESG',
      vsLastMonth: 'vs mois dernier',
      vsLastQuarter: 'vs trimestre dernier',
      target: 'Objectif',
      
      // Charts
      energyTrends: 'Tendances de Consommation d\'Énergie',
      energyTrendsSubtitle: 'Consommation mensuelle d\'énergie et pourcentage d\'énergie renouvelable',
      energyBySource: 'Énergie par Source',
      energyBySourceSubtitle: 'Répartition des sources d\'énergie',
      energyBySector: 'Énergie par Secteur',
      energyBySectorSubtitle: 'Répartition de la consommation par secteur d\'activité',
      
      // Facilities
      facility: 'Installation',
      location: 'Localisation',
      efficiency: 'Efficacité Énergétique',
      emissions: 'Émissions de CO₂',
      renewable: 'Renouvelable %',
      status: 'Statut',
      excellent: 'Excellent',
      good: 'Bon',
      warning: 'Attention',
      critical: 'Critique',
      
      // Sustainability
      carbonEmissions: 'Émissions de Carbone par Scope',
      carbonOffsetsApplied: 'Crédits Carbone Appliqués',
      netEmissions: 'Émissions Nettes',
      esgScores: 'Scores ESG',
      overallScore: 'Score Global',
      environmental: 'Environnemental',
      social: 'Social',
      governance: 'Gouvernance',
      sustainabilityTrends: 'Tendances de Durabilité',
      trendsSubtitle: 'Performance historique et progrès vers les objectifs',
      carbonIntensityReduction: 'Réduction de l\'Intensité Carbone',
      renewableEnergyAdoption: 'Adoption d\'Énergie Renouvelable',
      carbonNeutralTarget: 'Objectif Neutralité Carbone',
      renewableTarget: 'Objectif 100% Renouvelable',
      targetYear: 'Année Cible',
      progress: 'Progrès',
      current: 'Actuel',
      
      // Chatbot
      chatbot: 'Assistant',
      chatbotPlaceholder: 'Posez des questions sur les métriques de durabilité, les installations ou les objectifs...',
      send: 'Envoyer',
      poweredBy: 'Propulsé par Databricks Genie',
      
      // News Categories (uppercase for badges)
      categoryVeolia: 'VEOLIA',
      categoryEnergy: 'ÉNERGIE',
      categorySustainability: 'DURABILITÉ',
      categoryClimate: 'CLIMAT',
      
      // Loading
      loadingEnvira: 'Chargement d\'Envira...',
      
      // Units
      tonnes: 'tonnes',
      kwh: 'kWh',
      cubicMeters: 'm³',
      percent: '%',
      
      // Common
      loading: 'Chargement',
      error: 'Erreur',
      refresh: 'Actualiser',
      close: 'Fermer',
      save: 'Sauvegarder',
      cancel: 'Annuler',
      comingSoon: 'bientôt disponible...',
      activeAlerts: 'alertes actives',
      topPerformer: 'Meilleur',
      total: 'Total',
      average: 'Moyenne',
      onTrack: 'en cours',
      pending: 'en attente',
      online: 'En ligne',
      
      // Footer
      builtWith: 'Créé avec ❤️ par Hugues',
      readyForDatabricks: 'Prêt pour l\'intégration Databricks SQL',
    }
  },
  ar: {
    translation: {
      // Navigation
      overview: 'نظرة عامة',
      energy: 'الطاقة',
      facilities: 'المرافق',
      sustainability: 'الاستدامة',
      reports: 'التقارير',
      settings: 'الإعدادات',
      
      // Header
      controlTower: 'برج التحكم',
      news: 'أخبار',
      admin: 'مدير',
      notifications: 'الإشعارات',
      profile: 'الملف الشخصي',
      account: 'الحساب',
      logout: 'تسجيل الخروج',
      darkMode: 'الوضع الداكن',
      language: 'اللغة',
      markAllAsRead: 'تحديد الكل كمقروء',
      unread: 'غير مقروء',
      noNotifications: 'لا توجد إشعارات',
      
      // Dashboard
      dashboardOverview: 'لوحة التحكم',
      dashboardSubtitle: 'مقاييس الاستدامة في الوقت الفعلي ومؤشرات الأداء الرئيسية',
      energyManagement: 'إدارة الطاقة',
      energySubtitle: 'اتجاهات استهلاك الطاقة وتوزيع الطاقة المتجددة',
      facilitiesPerformance: 'أداء المرافق',
      facilitiesSubtitle: 'تصنيفات الأداء ومقاييس الاستدامة حسب المنشأة',
      sustainabilityMetrics: 'مقاييس الاستدامة',
      sustainabilitySubtitle: 'انبعاثات الكربون ونتائج ESG والتقدم نحو أهداف الاستدامة',
      reportsSubtitle: 'إنشاء وتنزيل تقارير الاستدامة',
      settingsSubtitle: 'قم بتكوين برج التحكم في الاستدامة الخاص بك',
      
      // KPIs
      totalEmissions: 'إجمالي انبعاثات CO₂',
      energyConsumption: 'استهلاك الطاقة',
      renewableEnergy: 'الطاقة المتجددة',
      waterUsage: 'استخدام المياه',
      wasteRecycling: 'معدل إعادة التدوير',
      esgScore: 'نتيجة ESG',
      vsLastMonth: 'مقابل الشهر الماضي',
      vsLastQuarter: 'مقابل الربع الأخير',
      target: 'الهدف',
      
      // Charts
      energyTrends: 'اتجاهات استهلاك الطاقة',
      energyTrendsSubtitle: 'استهلاك الطاقة الشهري ونسبة الطاقة المتجددة',
      energyBySource: 'الطاقة حسب المصدر',
      energyBySourceSubtitle: 'توزيع مصادر الطاقة',
      energyBySector: 'الطاقة حسب القطاع',
      energyBySectorSubtitle: 'تفصيل الاستهلاك حسب قطاع الأعمال',
      
      // Facilities
      facility: 'المنشأة',
      location: 'الموقع',
      efficiency: 'كفاءة الطاقة',
      emissions: 'انبعاثات CO₂',
      renewable: 'المتجددة %',
      status: 'الحالة',
      excellent: 'ممتاز',
      good: 'جيد',
      warning: 'تحذير',
      critical: 'حرج',
      
      // Sustainability
      carbonEmissions: 'انبعاثات الكربون حسب النطاق',
      carbonOffsetsApplied: 'أرصدة الكربون المطبقة',
      netEmissions: 'الانبعاثات الصافية',
      esgScores: 'درجات ESG',
      overallScore: 'النتيجة الإجمالية',
      environmental: 'بيئي',
      social: 'اجتماعي',
      governance: 'حوكمة',
      sustainabilityTrends: 'اتجاهات الاستدامة',
      trendsSubtitle: 'الأداء التاريخي والتقدم نحو الأهداف',
      carbonIntensityReduction: 'تقليل كثافة الكربون',
      renewableEnergyAdoption: 'اعتماد الطاقة المتجددة',
      carbonNeutralTarget: 'هدف الحياد الكربوني',
      renewableTarget: 'هدف 100٪ متجدد',
      targetYear: 'السنة المستهدفة',
      progress: 'التقدم',
      current: 'الحالي',
      
      // Chatbot
      chatbot: 'المساعد',
      chatbotPlaceholder: 'اسأل عن مقاييس الاستدامة أو المرافق أو الأهداف...',
      send: 'إرسال',
      poweredBy: 'مدعوم من Databricks Genie',
      
      // News Categories (uppercase for badges)
      categoryVeolia: 'فيوليا',
      categoryEnergy: 'طاقة',
      categorySustainability: 'استدامة',
      categoryClimate: 'المناخ',
      
      // Loading
      loadingEnvira: 'جاري تحميل Envira...',
      
      // Units
      tonnes: 'طن',
      kwh: 'كيلووات ساعة',
      cubicMeters: 'متر مكعب',
      percent: '%',
      
      // Common
      loading: 'جاري التحميل',
      error: 'خطأ',
      refresh: 'تحديث',
      close: 'إغلاق',
      save: 'حفظ',
      cancel: 'إلغاء',
      comingSoon: 'قريباً...',
      activeAlerts: 'تنبيهات نشطة',
      topPerformer: 'الأفضل',
      total: 'الإجمالي',
      average: 'المتوسط',
      onTrack: 'على المسار الصحيح',
      pending: 'قيد الانتظار',
      online: 'متصل',
      
      // Footer
      builtWith: 'صُنع بـ ❤️ بواسطة Hugues',
      readyForDatabricks: 'جاهز لتكامل Databricks SQL',
    }
  }
}

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('envira-language') || 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  })

// Set initial document direction on load
const currentLang = localStorage.getItem('envira-language') || 'en'
document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr'

export default i18n

