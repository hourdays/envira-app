export interface KPI {
  id: string
  label: string
  value: number
  unit: string
  change: number
  changeLabel: string
  trend: 'up' | 'down'
  target: number
}

export interface DashboardOverview {
  kpis: KPI[]
  lastUpdated: string
}

export interface EnergyTrends {
  timeSeries: Array<{
    month: string
    energyConsumption: number
    renewableEnergy: number
    carbonEmissions: number
  }>
  breakdown: {
    bySource: Array<{
      source: string
      value: number
      percentage: number
      color: string
    }>
    bySector: Array<{
      sector: string
      value: number
      percentage: number
    }>
  }
}

export interface Facility {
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

export interface FacilitiesPerformance {
  facilities: Facility[]
  summary: {
    totalFacilities: number
    averageEsgScore: number
    totalAlerts: number
    topPerformer: string
  }
}

export interface SustainabilityMetrics {
  carbon: {
    scope1: { value: number; unit: string; description: string; change: number }
    scope2: { value: number; unit: string; description: string; change: number }
    scope3: { value: number; unit: string; description: string; change: number }
    total: number
    offsetCredits: number
    netEmissions: number
  }
  esg: {
    environmental: { score: number; metrics: Array<{ name: string; score: number; target: number }> }
    social: { score: number; metrics: Array<{ name: string; score: number; target: number }> }
    governance: { score: number; metrics: Array<{ name: string; score: number; target: number }> }
    overallScore: number
  }
  targets: {
    carbonNeutral: {
      targetYear: number
      progress: number
      milestones: Array<{ year: number; target: number; actual: number | null; status: string }>
    }
    renewable: {
      targetYear: number
      targetPercentage: number
      currentPercentage: number
      progress: number
    }
  }
  trends: {
    carbonIntensity: Array<{ year: number; value: number }>
    renewableAdoption: Array<{ year: number; value: number }>
  }
}









