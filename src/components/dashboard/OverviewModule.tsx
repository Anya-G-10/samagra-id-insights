import { KPICard } from './KPICard';
import { nationalKPIs, enrollmentTrends, stateWiseData, updateTypeBreakdown, ageDistribution } from '@/lib/mockData';
import { Users, Activity, Fingerprint, AlertTriangle, Plane, Shield } from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

const kpiIcons = [Users, Activity, Fingerprint, AlertTriangle, Plane, Shield];

export function OverviewModule() {
  return (
    <div className="space-y-6">
      {/* KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {nationalKPIs.map((kpi, index) => (
          <KPICard 
            key={kpi.label} 
            data={kpi} 
            icon={kpiIcons[index]} 
            delay={index * 100}
          />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Trend Chart */}
        <div className="lg:col-span-2 glass-card p-6 animate-slide-up" style={{ animationDelay: '200ms' }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold">Enrollment & Update Trends</h3>
              <p className="text-sm text-muted-foreground">Monthly activity over the past year</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-chart-1" />
                <span className="text-muted-foreground">Enrollments</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-chart-2" />
                <span className="text-muted-foreground">Updates</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-chart-3" />
                <span className="text-muted-foreground">Biometric</span>
              </div>
            </div>
          </div>
          
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={enrollmentTrends}>
                <defs>
                  <linearGradient id="gradientEnrollments" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--chart-1))" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="hsl(var(--chart-1))" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradientUpdates" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradientBiometric" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--chart-3))" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="hsl(var(--chart-3))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
                <XAxis 
                  dataKey="month" 
                  stroke="hsl(var(--muted-foreground))" 
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))" 
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
                  }}
                  labelStyle={{ color: 'hsl(var(--foreground))' }}
                  formatter={(value: number) => [`${(value / 1000000).toFixed(2)}M`, '']}
                />
                <Area
                  type="monotone"
                  dataKey="enrollments"
                  stroke="hsl(var(--chart-1))"
                  strokeWidth={2}
                  fill="url(#gradientEnrollments)"
                />
                <Area
                  type="monotone"
                  dataKey="updates"
                  stroke="hsl(var(--chart-2))"
                  strokeWidth={2}
                  fill="url(#gradientUpdates)"
                />
                <Area
                  type="monotone"
                  dataKey="biometric"
                  stroke="hsl(var(--chart-3))"
                  strokeWidth={2}
                  fill="url(#gradientBiometric)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Update Type Breakdown */}
        <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '300ms' }}>
          <h3 className="text-lg font-semibold mb-2">Update Type Distribution</h3>
          <p className="text-sm text-muted-foreground mb-6">Breakdown by update category</p>
          
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={updateTypeBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {updateTypeBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                  formatter={(value: number) => [`${value}%`, '']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="grid grid-cols-2 gap-2 mt-4">
            {updateTypeBreakdown.map((item) => (
              <div key={item.type} className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs text-muted-foreground">{item.type}</span>
                <span className="text-xs font-mono font-medium ml-auto">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* State-wise Coverage */}
        <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '400ms' }}>
          <h3 className="text-lg font-semibold mb-2">State-wise Coverage</h3>
          <p className="text-sm text-muted-foreground mb-6">Top states by enrollment volume</p>
          
          <div className="space-y-3">
            {stateWiseData.slice(0, 6).map((state, index) => (
              <div key={state.state} className="flex items-center gap-4">
                <span className="w-6 text-xs text-muted-foreground font-mono">{index + 1}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{state.state}</span>
                    <span className="text-xs font-mono text-muted-foreground">
                      {(state.enrollments / 1000000).toFixed(0)}M
                    </span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000"
                      style={{ width: `${state.coverage}%` }}
                    />
                  </div>
                </div>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                  state.risk === 'low' ? 'bg-success/10 text-success' :
                  state.risk === 'medium' ? 'bg-warning/10 text-warning' :
                  'bg-destructive/10 text-destructive'
                }`}>
                  {state.coverage}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Age Distribution */}
        <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '500ms' }}>
          <h3 className="text-lg font-semibold mb-2">Age-Gender Distribution</h3>
          <p className="text-sm text-muted-foreground mb-6">Population pyramid</p>
          
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ageDistribution} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
                <XAxis 
                  type="number" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={11}
                  tickFormatter={(value) => `${Math.abs(value / 1000000)}M`}
                />
                <YAxis 
                  type="category" 
                  dataKey="ageGroup" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={11}
                  width={50}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                  formatter={(value: number) => [`${(value / 1000000).toFixed(1)}M`, '']}
                />
                <Bar dataKey="male" fill="hsl(var(--chart-2))" radius={[0, 4, 4, 0]} name="Male" />
                <Bar dataKey="female" fill="hsl(var(--chart-5))" radius={[0, 4, 4, 0]} name="Female" />
                <Legend />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
