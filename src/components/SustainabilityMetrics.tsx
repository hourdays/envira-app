import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import { Target, TrendingDown } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { SustainabilityMetrics } from '@/types'
import { formatNumber } from '@/lib/utils'

interface SustainabilityMetricsProps {
  data: SustainabilityMetrics
}

export default function SustainabilityMetrics({ data }: SustainabilityMetricsProps) {
  const { t } = useTranslation()

  const carbonData = [
    { scope: 'Scope 1', value: data.carbon.scope1.value, description: 'Direct' },
    { scope: 'Scope 2', value: data.carbon.scope2.value, description: 'Indirect Energy' },
    { scope: 'Scope 3', value: data.carbon.scope3.value, description: 'Value Chain' },
  ]

  const esgData = [
    { category: t('environmental'), score: data.esg.environmental.score },
    { category: t('social'), score: data.esg.social.score },
    { category: t('governance'), score: data.esg.governance.score },
  ]

  return (
    <div className="space-y-6">
      {/* Carbon Emissions Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">{t('carbonEmissions')}</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">{t('total')}: {formatNumber(data.carbon.total)} {t('tonnes')} CO₂e</CardDescription>
          </CardHeader>
          <CardContent className="no-rtl-mirror">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={carbonData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="scope" />
                <YAxis />
                <Tooltip formatter={(value: number) => [formatNumber(value) + ' ' + t('tonnes'), t('emissions')]} />
                <Bar dataKey="value" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 p-4 bg-green-50 dark:bg-green-900 rounded-lg border border-green-200 dark:border-green-700">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-green-900 dark:text-green-100">{t('carbonOffsetsApplied')}</span>
                <span className="text-lg font-bold text-green-700 dark:text-green-300 tabular-nums">
                  {formatNumber(data.carbon.offsetCredits)} {t('tonnes')}
                </span>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-sm font-medium text-green-900 dark:text-green-100">{t('netEmissions')}</span>
                <span className="text-lg font-bold text-green-700 dark:text-green-300 tabular-nums">
                  {formatNumber(data.carbon.netEmissions)} {t('tonnes')}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">{t('esgScores')}</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">{t('overallScore')}: {data.esg.overallScore}/100</CardDescription>
          </CardHeader>
          <CardContent className="no-rtl-mirror">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={esgData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" domain={[0, 100]} />
                <YAxis type="category" dataKey="category" />
                <Tooltip />
                <Bar dataKey="score" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-3">
              {esgData.map((item) => (
                <div key={item.category} className="flex items-center justify-between text-sm">
                  <span className="text-gray-700 dark:text-gray-300">{item.category}</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100 tabular-nums">{item.score}/100</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sustainability Trends */}
      <Card className="bg-white dark:bg-gray-800">
        <CardHeader>
          <CardTitle className="text-gray-900 dark:text-white">{t('sustainabilityTrends')}</CardTitle>
          <CardDescription className="text-gray-600 dark:text-gray-400">{t('trendsSubtitle')}</CardDescription>
        </CardHeader>
        <CardContent className="no-rtl-mirror">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">{t('carbonIntensityReduction')}</h4>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={data.trends.carbonIntensity}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#ef4444" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">{t('renewableEnergyAdoption')}</h4>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={data.trends.renewableAdoption}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip formatter={(value: number) => [value.toFixed(1) + '%', t('renewable')]} />
                  <Line type="monotone" dataKey="value" stroke="#10b981" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Targets Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-white">
              <Target className="w-5 h-5 text-green-600" />
              <span>{t('carbonNeutralTarget')}</span>
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">{t('targetYear')}: {data.targets.carbonNeutral.targetYear}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600 dark:text-gray-400">{t('progress')}</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100 tabular-nums">
                    {data.targets.carbonNeutral.progress}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <div
                    className="bg-green-600 dark:bg-green-500 h-3 rounded-full"
                    style={{ width: `${data.targets.carbonNeutral.progress}%` }}
                  />
                </div>
              </div>
              <div className="space-y-2">
                {data.targets.carbonNeutral.milestones.map((milestone) => (
                  <div
                    key={milestone.year}
                    className="flex items-center justify-between text-sm p-2 bg-gray-50 dark:bg-gray-700 rounded"
                  >
                    <span className="text-gray-700 dark:text-gray-300 tabular-nums">{milestone.year}</span>
                    <span className="text-gray-600 dark:text-gray-400 tabular-nums">
                      {t('target')}: {formatNumber(milestone.target)} {t('tonnes')}
                    </span>
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        milestone.status === 'on-track'
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                          : 'bg-gray-100 text-gray-600 dark:bg-gray-600 dark:text-gray-200'
                      }`}
                    >
                      {t(milestone.status === 'on-track' ? 'onTrack' : 'pending')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-white">
              <TrendingDown className="w-5 h-5 text-blue-600" />
              <span>{t('renewableTarget')}</span>
            </CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">{t('targetYear')}: {data.targets.renewable.targetYear}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600 dark:text-gray-400">{t('progress')}</span>
                  <span className="font-medium text-gray-900 dark:text-gray-100 tabular-nums">
                    {data.targets.renewable.currentPercentage}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <div
                    className="bg-blue-600 dark:bg-blue-500 h-3 rounded-full"
                    style={{ width: `${data.targets.renewable.currentPercentage}%` }}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
                  <div className="text-sm text-blue-700 dark:text-blue-300 mb-1">{t('current')}</div>
                  <div className="text-2xl font-bold text-blue-900 dark:text-blue-100 tabular-nums">
                    {data.targets.renewable.currentPercentage}%
                  </div>
                </div>
                <div className="p-4 bg-green-50 dark:bg-green-900 rounded-lg">
                  <div className="text-sm text-green-700 dark:text-green-300 mb-1">{t('target')}</div>
                  <div className="text-2xl font-bold text-green-900 dark:text-green-100 tabular-nums">
                    {data.targets.renewable.targetPercentage}%
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
