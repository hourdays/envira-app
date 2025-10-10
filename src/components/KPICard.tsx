import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingUp, TrendingDown, Target } from 'lucide-react'
import { cn, formatNumber, formatPercentage } from '@/lib/utils'
import { useTranslation } from 'react-i18next'
import type { KPI } from '@/types'

interface KPICardProps {
  kpi: KPI
}

export default function KPICard({ kpi }: KPICardProps) {
  const { t } = useTranslation()
  const isPositive = (kpi.trend === 'up' && kpi.change > 0) || (kpi.trend === 'down' && kpi.change < 0)
  const progress = (kpi.value / kpi.target) * 100

  // Map API labels to translation keys
  const getLabelKey = (label: string): string => {
    const labelMap: Record<string, string> = {
      'Total CO₂ Emissions': 'totalEmissions',
      'Energy Consumption': 'energyConsumption',
      'Renewable Energy': 'renewableEnergy',
      'Water Usage': 'waterUsage',
      'Waste Recycling Rate': 'wasteRecycling',
      'ESG Score': 'esgScore',
    }
    return labelMap[label] || label
  }

  // Map change labels to translation keys
  const getChangeLabelKey = (changeLabel: string): string => {
    if (changeLabel.includes('month')) return 'vsLastMonth'
    if (changeLabel.includes('quarter')) return 'vsLastQuarter'
    return changeLabel
  }

  return (
    <Card className="hover:shadow-lg transition-shadow bg-white dark:bg-gray-800">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">
          {t(getLabelKey(kpi.label))}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-gray-900 dark:text-white tabular-nums">
              {formatNumber(kpi.value, kpi.unit === '%' ? 1 : 0)}
            </span>
            <span className="text-lg text-gray-500 dark:text-gray-400">{kpi.unit}</span>
          </div>

          <div className="flex items-center gap-2">
            {kpi.trend === 'up' ? (
              <TrendingUp
                className={cn('w-4 h-4', isPositive ? 'text-green-600' : 'text-red-600')}
              />
            ) : (
              <TrendingDown
                className={cn('w-4 h-4', isPositive ? 'text-green-600' : 'text-red-600')}
              />
            )}
            <span
              className={cn(
                'text-sm font-medium tabular-nums',
                isPositive ? 'text-green-600' : 'text-red-600'
              )}
            >
              {Math.abs(kpi.change)}%
            </span>
            <span className="text-sm text-gray-500">{t(getChangeLabelKey(kpi.changeLabel))}</span>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-500 dark:text-gray-400 flex items-center gap-1">
                <Target className="w-3 h-3" />
                <span>{t('target')}: {formatNumber(kpi.target, kpi.unit === '%' ? 1 : 0)}</span>
              </span>
              <span className="text-gray-600 dark:text-gray-300 font-medium">
                {formatPercentage(progress)}
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className={cn(
                  'h-2 rounded-full transition-all',
                  progress >= 100 ? 'bg-green-500 dark:bg-green-400' : 'bg-blue-500 dark:bg-blue-400'
                )}
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
