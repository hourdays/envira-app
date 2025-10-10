import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { useTranslation } from 'react-i18next'
import type { EnergyTrends } from '@/types'
import { formatNumber } from '@/lib/utils'

interface EnergyChartProps {
  data: EnergyTrends
}

export default function EnergyChart({ data }: EnergyChartProps) {
  const { t } = useTranslation()

  return (
    <div className="space-y-6">
      {/* Time Series Chart */}
      <Card className="bg-white dark:bg-gray-800">
        <CardHeader>
          <CardTitle className="text-gray-900 dark:text-white">{t('energyTrends')}</CardTitle>
          <CardDescription className="text-gray-600 dark:text-gray-400">{t('energyTrendsSubtitle')}</CardDescription>
        </CardHeader>
        <CardContent className="no-rtl-mirror">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data.timeSeries}>
              <defs>
                <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorRenewable" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip
                formatter={(value: number, name: string) => {
                  if (name === t('energyConsumption')) return [formatNumber(value) + ' kWh', name]
                  if (name === t('renewableEnergy')) return [value.toFixed(1) + '%', name]
                  return [value, name]
                }}
              />
              <Legend />
              <Area
                yAxisId="left"
                type="monotone"
                dataKey="energyConsumption"
                name={t('energyConsumption')}
                stroke="#3b82f6"
                fillOpacity={1}
                fill="url(#colorEnergy)"
              />
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="renewableEnergy"
                name={t('renewableEnergy')}
                stroke="#10b981"
                fillOpacity={1}
                fill="url(#colorRenewable)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Energy Source Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">{t('energyBySource')}</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">{t('energyBySourceSubtitle')}</CardDescription>
          </CardHeader>
          <CardContent className="no-rtl-mirror">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={data.breakdown.bySource}
                  dataKey="value"
                  nameKey="source"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={({ source, percentage }) => `${source} ${percentage}%`}
                >
                  {data.breakdown.bySource.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => [formatNumber(value) + ' kWh', t('energy')]}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-gray-800">
          <CardHeader>
            <CardTitle className="text-gray-900 dark:text-white">{t('energyBySector')}</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">{t('energyBySectorSubtitle')}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {data.breakdown.bySector.map((sector) => (
                <div key={sector.sector} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-gray-700 dark:text-gray-200">{sector.sector}</span>
                    <span className="text-gray-600 dark:text-gray-300 tabular-nums">
                      {formatNumber(sector.value)} kWh ({sector.percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full"
                      style={{ width: `${sector.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
