import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Sparkles, Loader2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const getWelcomeMessage = (language: string) => {
  switch (language) {
    case 'ar':
      return 'مرحباً! أنا مساعد الاستدامة Envira المدعوم بـ Databricks Genie. يمكنني مساعدتك في فهم مقاييسك وتحليل أداء المرافق وتتبع التقدم نحو أهداف الاستدامة. كيف يمكنني مساعدتك؟'
    case 'fr':
      return 'Bonjour ! Je suis votre assistant de durabilité Envira alimenté par Databricks Genie. Je peux vous aider à comprendre vos métriques, analyser les performances des installations et suivre les progrès vers vos objectifs de durabilité. Comment puis-je vous aider ?'
    default:
      return 'Hello! I\'m your Envira sustainability assistant powered by Databricks Genie. I can help you understand your metrics, analyze facilities performance, and track progress towards your sustainability goals. What would you like to know?'
  }
}

export default function Chatbot() {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.language === 'ar'
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: getWelcomeMessage(i18n.language),
      timestamp: new Date(),
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  // Update welcome message when language changes
  useEffect(() => {
    setMessages(prev => {
      const newMessages = [...prev]
      if (newMessages[0] && newMessages[0].id === '1') {
        newMessages[0] = {
          ...newMessages[0],
          content: getWelcomeMessage(i18n.language)
        }
      }
      return newMessages
    })
  }, [i18n.language])

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate AI response (replace with actual Databricks Genie API call)
    setTimeout(() => {
      const aiResponse = generateResponse(input)
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date(),
      }
      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1500)
  }

  const generateResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase()
    const lang = i18n.language
    
    // Simple pattern matching for demo (replace with actual Databricks Genie integration)
    if (lowerQuery.includes('emission') || lowerQuery.includes('carbon') || lowerQuery.includes('co2') || lowerQuery.includes('انبعاث') || lowerQuery.includes('كربون')) {
      if (lang === 'ar') {
        return `بناءً على البيانات الحالية، إجمالي انبعاثات CO₂ الخاصة بك هو 45,678 طن، وهو أقل بنسبة 12.5٪ من الشهر الماضي. انبعاثاتك الصافية بعد تعويضات الكربون هي 33,678 طن. منشأة Berlin لديها أقل انبعاثات بـ 3,245 طن، بينما Shanghai لديها أعلى انبعاثات بـ 7,123 طن. هل تريد توصيات محددة لمزيد من التخفيض؟`
      } else if (lang === 'fr') {
        return `Selon les données actuelles, vos émissions totales de CO₂ sont de 45 678 tonnes, soit 12,5 % de moins que le mois dernier. Vos émissions nettes après compensation carbone sont de 33 678 tonnes. L'installation de Berlin a les émissions les plus faibles à 3 245 tonnes, tandis que Shanghai a les plus élevées à 7 123 tonnes. Souhaitez-vous des recommandations spécifiques pour une réduction supplémentaire ?`
      }
      return `Based on current data, your total CO₂ emissions are 45,678 tonnes, which is 12.5% lower than last month. Your net emissions after carbon offsets are 33,678 tonnes. The Berlin facility has the lowest emissions at 3,245 tonnes, while Shanghai has the highest at 7,123 tonnes. Would you like specific recommendations for further reduction?`
    }
    
    if (lowerQuery.includes('energy') || lowerQuery.includes('renewable') || lowerQuery.includes('طاقة') || lowerQuery.includes('متجدد') || lowerQuery.includes('énergie')) {
      if (lang === 'ar') {
        return `نسبة الطاقة المتجددة الحالية لديك هي 68.4٪، بزيادة 5.2٪ عن الشهر الماضي. تساهم الطاقة الشمسية بنسبة 32٪ من مزيج الطاقة الخاص بك، تليها طاقة الرياح بنسبة 27.5٪. للوصول إلى هدفك البالغ 75٪ من الطاقة المتجددة، أوصي بزيادة القدرة الشمسية في منشآت Mumbai وShanghai، والتي لديها حالياً أقل نسب الطاقة المتجددة.`
      } else if (lang === 'fr') {
        return `Votre pourcentage actuel d'énergie renouvelable est de 68,4 %, en hausse de 5,2 % par rapport au mois dernier. Le solaire contribue à 32 % de votre mix énergétique, suivi de l'éolien à 27,5 %. Pour atteindre votre objectif de 75 % de renouvelable, je recommande d'augmenter la capacité solaire dans les installations de Mumbai et Shanghai, qui ont actuellement les pourcentages de renouvelable les plus bas.`
      }
      return `Your current renewable energy percentage is 68.4%, up 5.2% from last month. Solar contributes 32% of your energy mix, followed by wind at 27.5%. To reach your 75% renewable target, I recommend increasing solar capacity at the Mumbai and Shanghai facilities, which currently have the lowest renewable percentages.`
    }
    
    if (lowerQuery.includes('facility') || lowerQuery.includes('facilities') || lowerQuery.includes('location') || lowerQuery.includes('منشأ') || lowerQuery.includes('مراف') || lowerQuery.includes('installation')) {
      if (lang === 'ar') {
        return `لديك 8 منشآت تتم مراقبتها. أفضل الأداء: 1) Berlin (ESG: 89)، 2) Singapore (ESG: 85)، 3) London (ESG: 86). تحتاج Mumbai وShanghai إلى اهتمام بدرجات ESG تبلغ 74 و72 على التوالي. حققت Berlin التميز من خلال 78٪ طاقة متجددة و87٪ إعادة تدوير النفايات. هل ترغب في توصيات تفصيلية للتحسين للمنشآت ذات الأداء الضعيف؟`
      } else if (lang === 'fr') {
        return `Vous avez 8 installations surveillées. Meilleurs résultats : 1) Berlin (ESG : 89), 2) Singapour (ESG : 85), 3) Londres (ESG : 86). Mumbai et Shanghai nécessitent une attention avec des scores ESG de 74 et 72 respectivement. Berlin a atteint l'excellence grâce à 78 % d'énergie renouvelable et 87 % de recyclage des déchets. Souhaitez-vous des recommandations détaillées d'amélioration pour les installations sous-performantes ?`
      }
      return `You have 8 facilities being monitored. Top performers: 1) Berlin (ESG: 89), 2) Singapore (ESG: 85), 3) London (ESG: 86). Mumbai and Shanghai need attention with ESG scores of 74 and 72 respectively. Berlin achieved excellence through 78% renewable energy and 87% waste recycling. Would you like detailed improvement recommendations for underperforming facilities?`
    }
    
    if (lowerQuery.includes('esg') || lowerQuery.includes('score') || lowerQuery.includes('نتيجة') || lowerQuery.includes('درجة')) {
      if (lang === 'ar') {
        return `نتيجة ESG الإجمالية الخاصة بك هي 78/100، بزيادة 4 نقاط عن الربع الأخير. التفصيل: البيئي (82)، الاجتماعي (76)، الحوكمة (78). أقوى المجالات لديك هي إدارة النفايات (88) وسلامة الموظفين (92). مجالات التحسين: المشاركة المجتمعية (68) والشفافية (68). أنت على المسار الصحيح للوصول إلى هدفك البالغ 85 بحلول الربع الرابع.`
      } else if (lang === 'fr') {
        return `Votre score ESG global est de 78/100, en hausse de 4 points par rapport au trimestre dernier. Répartition : Environnemental (82), Social (76), Gouvernance (78). Vos domaines les plus forts sont la gestion des déchets (88) et la sécurité des employés (92). Domaines d'amélioration : engagement communautaire (68) et transparence (68). Vous êtes sur la bonne voie pour atteindre votre objectif de 85 au T4.`
      }
      return `Your overall ESG score is 78/100, up 4 points from last quarter. Breakdown: Environmental (82), Social (76), Governance (78). Your strongest areas are waste management (88) and employee safety (92). Focus areas for improvement: community engagement (68) and transparency (68). You're on track to reach your target of 85 by Q4.`
    }
    
    if (lowerQuery.includes('target') || lowerQuery.includes('goal') || lowerQuery.includes('هدف') || lowerQuery.includes('غاية') || lowerQuery.includes('objectif') || lowerQuery.includes('cible')) {
      if (lang === 'ar') {
        return `لديك هدفان رئيسيان للاستدامة: 1) الحياد الكربوني بحلول 2030 - حالياً تقدم 62٪، على المسار الصحيح. 2) طاقة متجددة 100٪ بحلول 2028 - حالياً عند 68.4٪. بناءً على الاتجاهات الحالية، ستصل إلى الحياد الكربوني بحلول 2029 و100٪ متجددة بحلول أواخر 2027، متقدماً عن الجدول الزمني! هل تريد مني إنشاء خارطة طريق مفصلة؟`
      } else if (lang === 'fr') {
        return `Vous avez deux objectifs de durabilité principaux : 1) Neutralité carbone d'ici 2030 - actuellement 62 % de progression, sur la bonne voie. 2) 100 % d'énergie renouvelable d'ici 2028 - actuellement à 68,4 %. Sur la base des tendances actuelles, vous atteindrez la neutralité carbone d'ici 2029 et 100 % de renouvelable fin 2027, en avance sur le calendrier ! Voulez-vous que je crée une feuille de route détaillée ?`
      }
      return `You have two main sustainability targets: 1) Carbon Neutral by 2030 - currently 62% progress, on track. 2) 100% Renewable Energy by 2028 - currently at 68.4%. Based on current trends, you'll reach carbon neutrality by 2029 and 100% renewable by late 2027, ahead of schedule! Would you like me to create a detailed roadmap?`
    }
    
    if (lowerQuery.includes('water') || lowerQuery.includes('ماء') || lowerQuery.includes('مياه') || lowerQuery.includes('eau')) {
      if (lang === 'ar') {
        return `استخدام المياه الحالي هو 234,567 متر مكعب، بانخفاض 3.8٪ عن الشهر الماضي ويتجه نحو هدفك البالغ 220,000 متر مكعب. تستخدم منشأة Mumbai أكبر قدر من المياه بمعدل 23,450 متر مكعب. فكر في تطبيق حصاد مياه الأمطار وأنظمة إعادة تدوير المياه الرمادية هناك لتحقيق أقصى تأثير.`
      } else if (lang === 'fr') {
        return `L'utilisation actuelle de l'eau est de 234 567 m³, en baisse de 3,8 % par rapport au mois dernier et se dirige vers votre objectif de 220 000 m³. L'installation de Mumbai utilise le plus d'eau avec 23 450 m³. Envisagez de mettre en œuvre la récupération des eaux de pluie et des systèmes de recyclage des eaux grises pour un impact maximal.`
      }
      return `Current water usage is 234,567 m³, down 3.8% from last month and trending towards your target of 220,000 m³. The Mumbai facility uses the most water at 23,450 m³. Consider implementing rainwater harvesting and greywater recycling systems there for maximum impact.`
    }
    
    if (lowerQuery.includes('waste') || lowerQuery.includes('recycl') || lowerQuery.includes('نفايات') || lowerQuery.includes('تدوير') || lowerQuery.includes('déchet')) {
      if (lang === 'ar') {
        return `معدل إعادة تدوير النفايات الخاص بك هو 82.3٪، بزيادة 2.1٪ عن الشهر الماضي. تتصدر Singapore بنسبة 91٪ إعادة تدوير، بينما Shanghai لديها أقل نسبة عند 65٪. تنفيذ فرز أفضل للنفايات والشراكة مع مرافق إعادة التدوير المحلية في Shanghai يمكن أن يعزز معدلك الإجمالي أقرب إلى هدف 85٪.`
      } else if (lang === 'fr') {
        return `Votre taux de recyclage des déchets est de 82,3 %, en hausse de 2,1 % par rapport au mois dernier. Singapour est en tête avec 91 % de recyclage, tandis que Shanghai a le plus bas à 65 %. La mise en œuvre d'une meilleure séparation des déchets et le partenariat avec des installations de recyclage locales à Shanghai pourraient augmenter votre taux global plus près de l'objectif de 85 %.`
      }
      return `Your waste recycling rate is 82.3%, up 2.1% from last month. Singapore leads with 91% recycling, while Shanghai has the lowest at 65%. Implementing better waste segregation and partnering with local recycling facilities in Shanghai could boost your overall rate closer to the 85% target.`
    }
    
    if (lowerQuery.includes('report') || lowerQuery.includes('export') || lowerQuery.includes('تقرير') || lowerQuery.includes('rapport')) {
      if (lang === 'ar') {
        return `يمكنني مساعدتك في إنشاء تقارير استدامة مخصصة. التنسيقات المتاحة: PDF، CSV، Excel. أنواع التقارير: ملخص تنفيذي، تحليل مفصل للمنشآت، امتثال ESG، البصمة الكربونية، استهلاك الطاقة. أي نوع تريد إنشاءه؟`
      } else if (lang === 'fr') {
        return `Je peux vous aider à générer des rapports de durabilité personnalisés. Formats disponibles : PDF, CSV, Excel. Types de rapports : Résumé exécutif, Analyse détaillée des installations, Conformité ESG, Empreinte carbone, Consommation d'énergie. Quel type souhaitez-vous générer ?`
      }
      return `I can help you generate custom sustainability reports. Available formats: PDF, CSV, Excel. Report types: Executive Summary, Detailed Facility Analysis, ESG Compliance, Carbon Footprint, Energy Consumption. Which type would you like to generate?`
    }
    
    if (lowerQuery.includes('compare') || lowerQuery.includes('قارن') || lowerQuery.includes('مقارنة') || lowerQuery.includes('comparer')) {
      if (lang === 'ar') {
        return `يمكنني مقارنة المنشآت أو الفترات الزمنية أو المقاييس. على سبيل المثال: "قارن كفاءة الطاقة بين Berlin وMumbai" أو "قارن انبعاثات الربع الرابع 2024 مع الربع الأول 2025". ماذا تريد أن تقارن؟`
      } else if (lang === 'fr') {
        return `Je peux comparer des installations, des périodes ou des métriques. Par exemple : "Comparer l'efficacité énergétique Berlin vs Mumbai" ou "Comparer les émissions T4 2024 vs T1 2025". Que souhaitez-vous comparer ?`
      }
      return `I can compare facilities, time periods, or metrics. For example: "Compare Berlin vs Mumbai energy efficiency" or "Compare Q4 2024 vs Q1 2025 emissions". What would you like to compare?`
    }
    
    // Default response
    if (lang === 'ar') {
      return `يمكنني مساعدتك في الأسئلة حول:

• انبعاثات الكربون واستراتيجيات التخفيض
• استهلاك الطاقة والطاقة المتجددة
• أداء المرافق والتصنيفات
• نتائج ESG ومجالات التحسين
• أهداف الاستدامة والتقدم
• استخدام المياه والحفاظ عليها
• معدلات إعادة تدوير النفايات
• التقارير والمقارنات المخصصة

ما هي المعلومات المحددة التي ترغب في استكشافها؟`
    } else if (lang === 'fr') {
      return `Je peux vous aider avec des questions sur :

• Les émissions de carbone et stratégies de réduction
• La consommation d'énergie et l'énergie renouvelable
• Les performances et classements des installations
• Les scores ESG et domaines d'amélioration
• Les objectifs de durabilité et les progrès
• L'utilisation et la conservation de l'eau
• Les taux de recyclage des déchets
• Les rapports et comparaisons personnalisés

Quelles informations spécifiques souhaitez-vous explorer ?`
    }
    return `I can help you with questions about:
    
• Carbon emissions and reduction strategies
• Energy consumption and renewable energy
• Facility performance and rankings
• ESG scores and improvement areas
• Sustainability targets and progress
• Water usage and conservation
• Waste recycling rates
• Custom reports and comparisons

What specific information would you like to explore?`
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className={cn(
            "fixed bottom-6 w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 rounded-full shadow-lg flex items-center justify-center z-50 transition-all hover:scale-110",
            isRTL ? "left-6" : "right-6"
          )}
        >
          <MessageCircle className="w-6 h-6 text-white" />
          <span className={cn(
            "absolute -top-1 w-3 h-3 bg-red-500 rounded-full animate-pulse",
            isRTL ? "-left-1" : "-right-1"
          )}></span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className={cn(
          "fixed bottom-6 w-96 h-[600px] bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 z-50 flex flex-col overflow-hidden",
          isRTL ? "left-6" : "right-6"
        )}
        dir={isRTL ? 'rtl' : 'ltr'}
        >
            {/* Header */}
            <div className="bg-gradient-to-r from-green-500 to-green-600 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">{t('chatbot')}</h3>
                  <p className="text-xs text-white/80 flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></span>
                    <span>{t('online')}</span>
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/20 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    'flex',
                    message.role === 'user' 
                      ? (isRTL ? 'justify-start' : 'justify-end')
                      : (isRTL ? 'justify-end' : 'justify-start')
                  )}
                >
                  <div
                    className={cn(
                      'max-w-[80%] rounded-2xl px-4 py-2',
                      message.role === 'user'
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100'
                    )}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    <p
                      className={cn(
                        'text-xs mt-1',
                        message.role === 'user'
                          ? 'text-green-100'
                          : 'text-gray-500 dark:text-gray-400'
                      )}
                    >
                      {formatTime(message.timestamp)}
                    </p>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className={cn(
                  'flex',
                  isRTL ? 'justify-end' : 'justify-start'
                )}>
                  <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl px-4 py-3">
                    <Loader2 className="w-5 h-5 text-gray-500 animate-spin" />
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={t('chatbotPlaceholder')}
                  className="flex-1 px-4 py-2 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-900 dark:text-gray-100 placeholder-gray-500"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  className="p-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed rounded-lg transition-colors"
                >
                  <Send className={cn("w-5 h-5 text-white", isRTL && "scale-x-[-1]")} />
                </button>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
                {t('poweredBy')}
              </p>
            </div>
        </div>
      )}
    </>
  )
}
