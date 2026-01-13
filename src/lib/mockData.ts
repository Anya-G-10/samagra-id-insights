import { 
  KPIData, 
  InclusionRisk, 
  MigrationFlow, 
  LifeEventPattern, 
  BiometricAnomaly,
  PolicySimulation 
} from '@/types/data';

export const nationalKPIs: KPIData[] = [
  { 
    label: 'Total Enrollments', 
    value: '1.39B', 
    change: 2.3, 
    changeLabel: 'vs last quarter',
    trend: 'up' 
  },
  { 
    label: 'Active Updates (30d)', 
    value: '47.2M', 
    change: 12.5, 
    changeLabel: 'vs last month',
    trend: 'up' 
  },
  { 
    label: 'Biometric Refresh Rate', 
    value: '78.4%', 
    change: -1.2, 
    changeLabel: 'vs target',
    trend: 'down' 
  },
  { 
    label: 'High Risk PINs', 
    value: '2,847', 
    change: -8.3, 
    changeLabel: 'vs last quarter',
    trend: 'up' 
  },
  { 
    label: 'Migration Events', 
    value: '8.9M', 
    change: 15.7, 
    changeLabel: 'YoY growth',
    trend: 'up' 
  },
  { 
    label: 'Fraud Alerts', 
    value: '156', 
    change: -23.4, 
    changeLabel: 'vs last week',
    trend: 'up' 
  },
];

export const enrollmentTrends = [
  { month: 'Jan', enrollments: 4200000, updates: 3800000, biometric: 2100000 },
  { month: 'Feb', enrollments: 3900000, updates: 4100000, biometric: 2300000 },
  { month: 'Mar', enrollments: 4500000, updates: 4400000, biometric: 2500000 },
  { month: 'Apr', enrollments: 4100000, updates: 4200000, biometric: 2200000 },
  { month: 'May', enrollments: 4800000, updates: 4600000, biometric: 2800000 },
  { month: 'Jun', enrollments: 5200000, updates: 5100000, biometric: 3100000 },
  { month: 'Jul', enrollments: 4900000, updates: 4800000, biometric: 2900000 },
  { month: 'Aug', enrollments: 5100000, updates: 5200000, biometric: 3200000 },
  { month: 'Sep', enrollments: 5400000, updates: 5300000, biometric: 3400000 },
  { month: 'Oct', enrollments: 5600000, updates: 5500000, biometric: 3600000 },
  { month: 'Nov', enrollments: 5300000, updates: 5200000, biometric: 3300000 },
  { month: 'Dec', enrollments: 4700000, updates: 4500000, biometric: 2700000 },
];

export const stateWiseData = [
  { state: 'Uttar Pradesh', enrollments: 234000000, coverage: 98.2, risk: 'low' },
  { state: 'Maharashtra', enrollments: 126000000, coverage: 99.1, risk: 'low' },
  { state: 'Bihar', enrollments: 118000000, coverage: 95.4, risk: 'medium' },
  { state: 'West Bengal', enrollments: 98000000, coverage: 97.8, risk: 'low' },
  { state: 'Madhya Pradesh', enrollments: 82000000, coverage: 96.3, risk: 'low' },
  { state: 'Tamil Nadu', enrollments: 78000000, coverage: 99.4, risk: 'low' },
  { state: 'Rajasthan', enrollments: 76000000, coverage: 97.1, risk: 'low' },
  { state: 'Karnataka', enrollments: 68000000, coverage: 98.9, risk: 'low' },
];

export const inclusionRiskData: InclusionRisk[] = [
  { pinCode: '847226', state: 'Bihar', district: 'Madhubani', riskLevel: 'high', riskScore: 0.89, enrollmentPenetration: 72.3, updateFrequency: 0.12 },
  { pinCode: '794115', state: 'Meghalaya', district: 'East Khasi Hills', riskLevel: 'high', riskScore: 0.87, enrollmentPenetration: 68.9, updateFrequency: 0.08 },
  { pinCode: '756100', state: 'Odisha', district: 'Mayurbhanj', riskLevel: 'high', riskScore: 0.85, enrollmentPenetration: 74.5, updateFrequency: 0.15 },
  { pinCode: '388255', state: 'Gujarat', district: 'Dahod', riskLevel: 'high', riskScore: 0.82, enrollmentPenetration: 76.8, updateFrequency: 0.18 },
  { pinCode: '515801', state: 'Andhra Pradesh', district: 'Anantapur', riskLevel: 'medium', riskScore: 0.68, enrollmentPenetration: 82.4, updateFrequency: 0.25 },
  { pinCode: '495001', state: 'Chhattisgarh', district: 'Bilaspur', riskLevel: 'medium', riskScore: 0.65, enrollmentPenetration: 84.1, updateFrequency: 0.28 },
  { pinCode: '834001', state: 'Jharkhand', district: 'Ranchi', riskLevel: 'medium', riskScore: 0.61, enrollmentPenetration: 86.5, updateFrequency: 0.31 },
  { pinCode: '110001', state: 'Delhi', district: 'Central Delhi', riskLevel: 'low', riskScore: 0.23, enrollmentPenetration: 99.2, updateFrequency: 0.78 },
];

export const migrationFlows: MigrationFlow[] = [
  { origin: 'Bihar', destination: 'Maharashtra', count: 1250000, type: 'inter_state', seasonal: true },
  { origin: 'Uttar Pradesh', destination: 'Delhi', count: 980000, type: 'inter_state', seasonal: false },
  { origin: 'Rajasthan', destination: 'Gujarat', count: 720000, type: 'inter_state', seasonal: true },
  { origin: 'Odisha', destination: 'Andhra Pradesh', count: 450000, type: 'inter_state', seasonal: true },
  { origin: 'Jharkhand', destination: 'West Bengal', count: 380000, type: 'inter_state', seasonal: false },
  { origin: 'West Bengal', destination: 'Karnataka', count: 320000, type: 'inter_state', seasonal: false },
  { origin: 'Tamil Nadu', destination: 'Kerala', count: 280000, type: 'inter_state', seasonal: false },
  { origin: 'Madhya Pradesh', destination: 'Maharashtra', count: 510000, type: 'inter_state', seasonal: true },
];

export const lifeEventPatterns: LifeEventPattern[] = [
  { eventType: 'Education Migration', ageGroup: '18-22', frequency: 2340000, trend: 8.5 },
  { eventType: 'Marriage (Name Change)', ageGroup: '20-30', frequency: 1890000, trend: 3.2 },
  { eventType: 'Employment Relocation', ageGroup: '22-35', frequency: 3210000, trend: 12.1 },
  { eventType: 'Elderly Biometric Refresh', ageGroup: '60+', frequency: 890000, trend: -5.4 },
  { eventType: 'Child-to-Adult Transition', ageGroup: '5-15', frequency: 4520000, trend: 2.8 },
  { eventType: 'Mobile Number Update', ageGroup: '18-45', frequency: 8900000, trend: 15.3 },
];

export const biometricAnomalies: BiometricAnomaly[] = [
  { centerId: 'EC-MH-4521', pinCode: '400001', anomalyType: 'Excessive adult updates', severity: 'critical', count: 847, date: '2024-01-15' },
  { centerId: 'EC-UP-2341', pinCode: '201301', anomalyType: 'Missing child transitions', severity: 'warning', count: 234, date: '2024-01-14' },
  { centerId: 'EC-BR-1122', pinCode: '800001', anomalyType: 'Unusual time patterns', severity: 'warning', count: 156, date: '2024-01-14' },
  { centerId: 'EC-DL-0012', pinCode: '110001', anomalyType: 'High rejection rate', severity: 'critical', count: 421, date: '2024-01-13' },
  { centerId: 'EC-KA-3344', pinCode: '560001', anomalyType: 'Device calibration issue', severity: 'info', count: 89, date: '2024-01-13' },
  { centerId: 'EC-TN-5566', pinCode: '600001', anomalyType: 'Duplicate submissions', severity: 'warning', count: 167, date: '2024-01-12' },
];

export const policySimulations: PolicySimulation[] = [
  { scenario: 'Mobile Enrollment Camps (+500)', coverageIncrease: 3.2, cost: 125000000, efficiency: 0.78 },
  { scenario: 'Mandatory Age-15 Biometric', coverageIncrease: 5.1, cost: 89000000, efficiency: 0.91 },
  { scenario: 'Door-to-door in High-Risk PINs', coverageIncrease: 8.4, cost: 340000000, efficiency: 0.65 },
  { scenario: 'Digital Kiosk Network (+1000)', coverageIncrease: 4.7, cost: 210000000, efficiency: 0.82 },
];

export const ageDistribution = [
  { ageGroup: '0-5', male: 58000000, female: 54000000 },
  { ageGroup: '6-14', male: 112000000, female: 105000000 },
  { ageGroup: '15-25', male: 125000000, female: 118000000 },
  { ageGroup: '26-40', male: 165000000, female: 158000000 },
  { ageGroup: '41-60', male: 142000000, female: 138000000 },
  { ageGroup: '60+', male: 68000000, female: 74000000 },
];

export const updateTypeBreakdown = [
  { type: 'Address', value: 42, color: 'hsl(var(--chart-1))' },
  { type: 'Mobile', value: 28, color: 'hsl(var(--chart-2))' },
  { type: 'Name', value: 15, color: 'hsl(var(--chart-3))' },
  { type: 'DOB', value: 8, color: 'hsl(var(--chart-4))' },
  { type: 'Biometric', value: 7, color: 'hsl(var(--chart-5))' },
];
