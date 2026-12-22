/**
 * Mock data functions structured for easy migration to Databricks SQL
 * Each function represents a potential SQL query
 */

/**
 * Dashboard Overview KPIs
 * SQL equivalent: SELECT * FROM dashboard_kpis WHERE date = CURRENT_DATE
 */
export function getDashboardOverview() {
  return {
    kpis: [
      {
        id: 'total_emissions',
        label: 'Total CO₂ Emissions',
        value: 45678,
        unit: 'tonnes',
        change: -12.5,
        changeLabel: 'vs last month',
        trend: 'down',
        target: 42000,
      },
      {
        id: 'energy_consumption',
        label: 'Energy Consumption',
        value: 892456,
        unit: 'kWh',
        change: -8.3,
        changeLabel: 'vs last month',
        trend: 'down',
        target: 850000,
      },
      {
        id: 'renewable_energy',
        label: 'Renewable Energy',
        value: 68.4,
        unit: '%',
        change: 5.2,
        changeLabel: 'vs last month',
        trend: 'up',
        target: 75,
      },
      {
        id: 'water_usage',
        label: 'Water Usage',
        value: 234567,
        unit: 'm³',
        change: -3.8,
        changeLabel: 'vs last month',
        trend: 'down',
        target: 220000,
      },
      {
        id: 'waste_recycling',
        label: 'Waste Recycling Rate',
        value: 82.3,
        unit: '%',
        change: 2.1,
        changeLabel: 'vs last month',
        trend: 'up',
        target: 85,
      },
      {
        id: 'esg_score',
        label: 'ESG Score',
        value: 78,
        unit: '/100',
        change: 4.0,
        changeLabel: 'vs last quarter',
        trend: 'up',
        target: 85,
      },
    ],
    lastUpdated: new Date().toISOString(),
  };
}

/**
 * Energy Trends Time Series
 * SQL equivalent: SELECT date, energy_consumption, renewable_energy, carbon_emissions 
 *                 FROM energy_trends WHERE date >= DATE_SUB(CURRENT_DATE, 12, 'MONTH')
 */
export function getEnergyTrends() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  return {
    timeSeries: months.map((month, index) => ({
      month,
      energyConsumption: 850000 + Math.random() * 100000 - 50000,
      renewableEnergy: 55 + (index * 1.2) + Math.random() * 5,
      carbonEmissions: 50000 - (index * 500) + Math.random() * 5000,
    })),
    breakdown: {
      bySource: [
        { source: 'Solar', value: 285000, percentage: 32, color: '#f59e0b' },
        { source: 'Wind', value: 245000, percentage: 27.5, color: '#3b82f6' },
        { source: 'Hydro', value: 78000, percentage: 8.7, color: '#06b6d4' },
        { source: 'Natural Gas', value: 196000, percentage: 22, color: '#8b5cf6' },
        { source: 'Grid', value: 88456, percentage: 9.8, color: '#6b7280' },
      ],
      bySector: [
        { sector: 'Manufacturing', value: 445000, percentage: 49.8 },
        { sector: 'Facilities', value: 267000, percentage: 29.9 },
        { sector: 'Transportation', value: 125456, percentage: 14.1 },
        { sector: 'IT Infrastructure', value: 55000, percentage: 6.2 },
      ],
    },
  };
}

/**
 * Facilities Performance Rankings
 * SQL equivalent: SELECT facility_id, facility_name, location, esg_score, energy_efficiency
 *                 FROM facilities_performance ORDER BY esg_score DESC
 */
export function getFacilitiesPerformance() {
  return {
    facilities: [
      {
        id: 'FAC001',
        name: 'Berlin Manufacturing Hub',
        location: 'Berlin, Germany',
        esgScore: 89,
        energyEfficiency: 92,
        co2Emissions: 3245,
        waterUsage: 12450,
        wasteRecycling: 87,
        renewableEnergy: 78,
        status: 'excellent',
        alerts: 0,
      },
      {
        id: 'FAC002',
        name: 'Singapore Operations Center',
        location: 'Singapore',
        esgScore: 85,
        energyEfficiency: 88,
        co2Emissions: 2890,
        waterUsage: 10230,
        wasteRecycling: 91,
        renewableEnergy: 82,
        status: 'excellent',
        alerts: 0,
      },
      {
        id: 'FAC003',
        name: 'Austin Tech Campus',
        location: 'Austin, USA',
        esgScore: 82,
        energyEfficiency: 85,
        co2Emissions: 4567,
        waterUsage: 15670,
        wasteRecycling: 79,
        renewableEnergy: 65,
        status: 'good',
        alerts: 1,
      },
      {
        id: 'FAC004',
        name: 'São Paulo Distribution',
        location: 'São Paulo, Brazil',
        esgScore: 78,
        energyEfficiency: 81,
        co2Emissions: 5234,
        waterUsage: 18900,
        wasteRecycling: 74,
        renewableEnergy: 58,
        status: 'good',
        alerts: 2,
      },
      {
        id: 'FAC005',
        name: 'Mumbai Production Facility',
        location: 'Mumbai, India',
        esgScore: 74,
        energyEfficiency: 76,
        co2Emissions: 6789,
        waterUsage: 23450,
        wasteRecycling: 68,
        renewableEnergy: 52,
        status: 'warning',
        alerts: 3,
      },
      {
        id: 'FAC006',
        name: 'Shanghai Logistics Center',
        location: 'Shanghai, China',
        esgScore: 72,
        energyEfficiency: 74,
        co2Emissions: 7123,
        waterUsage: 25670,
        wasteRecycling: 65,
        renewableEnergy: 48,
        status: 'warning',
        alerts: 4,
      },
      {
        id: 'FAC007',
        name: 'London Office Complex',
        location: 'London, UK',
        esgScore: 86,
        energyEfficiency: 89,
        co2Emissions: 2456,
        waterUsage: 8900,
        wasteRecycling: 88,
        renewableEnergy: 75,
        status: 'excellent',
        alerts: 0,
      },
      {
        id: 'FAC008',
        name: 'Tokyo R&D Center',
        location: 'Tokyo, Japan',
        esgScore: 84,
        energyEfficiency: 87,
        co2Emissions: 3012,
        waterUsage: 9870,
        wasteRecycling: 85,
        renewableEnergy: 71,
        status: 'excellent',
        alerts: 0,
      },
    ],
    summary: {
      totalFacilities: 8,
      averageEsgScore: 81.3,
      totalAlerts: 10,
      topPerformer: 'Berlin Manufacturing Hub',
    },
  };
}

/**
 * Sustainability Metrics including Carbon & ESG
 * SQL equivalent: SELECT * FROM sustainability_metrics WHERE period = 'current_year'
 */
export function getSustainabilityMetrics() {
  return {
    carbon: {
      scope1: {
        value: 15234,
        unit: 'tonnes CO₂e',
        description: 'Direct emissions from owned sources',
        change: -8.2,
      },
      scope2: {
        value: 22456,
        unit: 'tonnes CO₂e',
        description: 'Indirect emissions from purchased energy',
        change: -15.3,
      },
      scope3: {
        value: 7988,
        unit: 'tonnes CO₂e',
        description: 'Other indirect emissions in value chain',
        change: -5.1,
      },
      total: 45678,
      offsetCredits: 12000,
      netEmissions: 33678,
    },
    esg: {
      environmental: {
        score: 82,
        metrics: [
          { name: 'Energy Efficiency', score: 85, target: 90 },
          { name: 'Renewable Energy', score: 78, target: 85 },
          { name: 'Waste Management', score: 88, target: 90 },
          { name: 'Water Conservation', score: 76, target: 80 },
        ],
      },
      social: {
        score: 76,
        metrics: [
          { name: 'Diversity & Inclusion', score: 72, target: 80 },
          { name: 'Employee Safety', score: 92, target: 95 },
          { name: 'Community Engagement', score: 68, target: 75 },
          { name: 'Supply Chain Ethics', score: 74, target: 80 },
        ],
      },
      governance: {
        score: 78,
        metrics: [
          { name: 'Board Diversity', score: 75, target: 80 },
          { name: 'Ethics & Compliance', score: 88, target: 90 },
          { name: 'Risk Management', score: 82, target: 85 },
          { name: 'Transparency', score: 68, target: 75 },
        ],
      },
      overallScore: 78,
    },
    targets: {
      carbonNeutral: {
        targetYear: 2030,
        progress: 62,
        milestones: [
          { year: 2024, target: 45000, actual: 45678, status: 'on-track' },
          { year: 2025, target: 40000, actual: null, status: 'planned' },
          { year: 2026, target: 35000, actual: null, status: 'planned' },
          { year: 2030, target: 0, actual: null, status: 'planned' },
        ],
      },
      renewable: {
        targetYear: 2028,
        targetPercentage: 100,
        currentPercentage: 68.4,
        progress: 68.4,
      },
    },
    trends: {
      carbonIntensity: [
        { year: 2020, value: 125 },
        { year: 2021, value: 118 },
        { year: 2022, value: 108 },
        { year: 2023, value: 95 },
        { year: 2024, value: 82 },
      ],
      renewableAdoption: [
        { year: 2020, value: 35 },
        { year: 2021, value: 45 },
        { year: 2022, value: 52 },
        { year: 2023, value: 61 },
        { year: 2024, value: 68.4 },
      ],
    },
  };
}









