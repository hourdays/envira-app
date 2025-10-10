import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { MapPin, AlertTriangle, TrendingUp } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils'
import type { FacilitiesPerformance } from '@/types'

interface FacilitiesTableProps {
  data: FacilitiesPerformance
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'excellent':
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
    case 'good':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
    case 'warning':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
    case 'critical':
      return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
  }
}

export default function FacilitiesTable({ data }: FacilitiesTableProps) {
  const { t } = useTranslation()

  return (
    <Card className="bg-white dark:bg-gray-800">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-gray-900 dark:text-white">{t('facilitiesPerformance')}</CardTitle>
            <CardDescription className="text-gray-600 dark:text-gray-400">
              {data.summary.totalFacilities} {t('facilities')} · {t('esgScore')}: {data.summary.averageEsgScore}/100 · {data.summary.totalAlerts} {t('activeAlerts')}
            </CardDescription>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-2 text-green-600">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">{t('topPerformer')}: {data.summary.topPerformer}</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left rtl:text-right py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-200">
                  {t('facility')}
                </th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-200">
                  {t('esgScore')}
                </th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-200">
                  {t('efficiency')}
                </th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-200">
                  {t('emissions')}
                </th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-200">
                  {t('renewable')}
                </th>
                <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-200">
                  {t('status')}
                </th>
              </tr>
            </thead>
            <tbody>
              {data.facilities.map((facility) => (
                <tr
                  key={facility.id}
                  className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <td className="py-3 px-4">
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">{facility.name}</div>
                      <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                        <MapPin className="w-3 h-3" />
                        <span>{facility.location}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center">
                      <div
                        className={cn(
                          'text-lg font-bold tabular-nums',
                          facility.esgScore >= 80
                            ? 'text-green-600'
                            : facility.esgScore >= 70
                            ? 'text-blue-600'
                            : 'text-yellow-600'
                        )}
                      >
                        {facility.esgScore}
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="text-sm font-medium text-gray-900 dark:text-white tabular-nums">
                        {facility.energyEfficiency}%
                      </span>
                      <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mt-1">
                        <div
                          className="bg-blue-600 dark:bg-blue-500 h-1.5 rounded-full"
                          style={{ width: `${facility.energyEfficiency}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center text-sm text-gray-900 dark:text-gray-200 tabular-nums">
                    {facility.co2Emissions.toLocaleString()} t
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={cn(
                        'text-sm font-medium tabular-nums',
                        facility.renewableEnergy >= 70 ? 'text-green-600 dark:text-green-400' : 'text-gray-900 dark:text-gray-200'
                      )}
                    >
                      {facility.renewableEnergy}%
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <span
                        className={cn(
                          'px-2 py-1 rounded-full text-xs font-medium',
                          getStatusColor(facility.status)
                        )}
                      >
                        {t(facility.status)}
                      </span>
                      {facility.alerts > 0 && (
                        <div className="flex items-center gap-1 text-yellow-600 dark:text-yellow-500">
                          <AlertTriangle className="w-4 h-4" />
                          <span className="text-xs font-medium">{facility.alerts}</span>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
