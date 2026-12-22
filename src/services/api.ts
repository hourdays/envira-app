import type { DashboardOverview, EnergyTrends, FacilitiesPerformance, SustainabilityMetrics } from '@/types'

const API_BASE_URL = '/api'

async function fetchAPI<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`)
  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`)
  }
  return response.json()
}

export const api = {
  getDashboardOverview: () => fetchAPI<DashboardOverview>('/dashboard/overview'),
  getEnergyTrends: () => fetchAPI<EnergyTrends>('/energy/trends'),
  getFacilitiesPerformance: () => fetchAPI<FacilitiesPerformance>('/facilities/performance'),
  getSustainabilityMetrics: () => fetchAPI<SustainabilityMetrics>('/sustainability/metrics'),
}









