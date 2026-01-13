// Column mapping configuration for flexible dataset handling
export interface ColumnMapping {
  aadhaarStatus?: string;
  age?: string;
  gender?: string;
  pinCode?: string;
  enrollmentDate?: string;
  centerId?: string;
  district?: string;
  state?: string;
  updateType?: string;
  updateDate?: string;
  interStateChangeFlag?: string;
  biometricType?: string;
}

export interface EnrollmentRecord {
  aadhaarStatus: string;
  age: number;
  gender: string;
  pinCode: string;
  enrollmentDate: string;
  centerId: string;
  district: string;
  state: string;
}

export interface DemographicUpdateRecord {
  updateType: 'address' | 'mobile' | 'name' | 'DOB' | string;
  updateDate: string;
  age: number;
  pinCode: string;
  interStateChangeFlag: boolean;
}

export interface BiometricUpdateRecord {
  biometricType: string;
  updateDate: string;
  age: number;
  centerId: string;
  pinCode: string;
}

export interface KPIData {
  label: string;
  value: string | number;
  change?: number;
  changeLabel?: string;
  trend?: 'up' | 'down' | 'neutral';
}

export interface InclusionRisk {
  pinCode: string;
  state: string;
  district: string;
  riskLevel: 'high' | 'medium' | 'low';
  riskScore: number;
  enrollmentPenetration: number;
  updateFrequency: number;
}

export interface MigrationFlow {
  origin: string;
  destination: string;
  count: number;
  type: 'inter_state' | 'inter_district';
  seasonal: boolean;
}

export interface LifeEventPattern {
  eventType: string;
  ageGroup: string;
  frequency: number;
  trend: number;
}

export interface BiometricAnomaly {
  centerId: string;
  pinCode: string;
  anomalyType: string;
  severity: 'critical' | 'warning' | 'info';
  count: number;
  date: string;
}

export interface PolicySimulation {
  scenario: string;
  coverageIncrease: number;
  cost: number;
  efficiency: number;
}

export type ModuleType = 'overview' | 'inclusion' | 'migration' | 'life-events' | 'biometric' | 'policy';
