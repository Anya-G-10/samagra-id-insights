import { lifeEventPatterns } from '@/lib/mockData';
import { GraduationCap, Heart, Briefcase, UserPlus, Phone, Fingerprint, TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';

const eventIcons: Record<string, React.ComponentType<any>> = {
  'Education Migration': GraduationCap,
  'Marriage (Name Change)': Heart,
  'Employment Relocation': Briefcase,
  'Elderly Biometric Refresh': Fingerprint,
  'Child-to-Adult Transition': UserPlus,
  'Mobile Number Update': Phone,
};

const monthlyForecast = [
  { month: 'Jan', education: 180, marriage: 120, employment: 280, biometric: 85 },
  { month: 'Feb', education: 165, marriage: 145, employment: 260, biometric: 82 },
  { month: 'Mar', education: 210, marriage: 168, employment: 320, biometric: 90 },
  { month: 'Apr', education: 245, marriage: 195, employment: 380, biometric: 88 },
  { month: 'May', education: 320, marriage: 210, employment: 420, biometric: 95 },
  { month: 'Jun', education: 380, marriage: 180, employment: 390, biometric: 92 },
  { month: 'Jul', education: 290, marriage: 165, employment: 350, biometric: 88 },
  { month: 'Aug', education: 250, marriage: 155, employment: 340, biometric: 85 },
  { month: 'Sep', education: 220, marriage: 175, employment: 360, biometric: 90 },
  { month: 'Oct', education: 195, marriage: 220, employment: 380, biometric: 92 },
  { month: 'Nov', education: 175, marriage: 280, employment: 340, biometric: 88 },
  { month: 'Dec', education: 160, marriage: 240, employment: 290, biometric: 78 },
];

const radarData = [
  { event: 'Education', current: 85, predicted: 92 },
  { event: 'Marriage', current: 72, predicted: 78 },
  { event: 'Employment', current: 88, predicted: 95 },
  { event: 'Biometric', current: 65, predicted: 70 },
  { event: 'Mobile', current: 92, predicted: 96 },
  { event: 'Address', current: 78, predicted: 82 },
];

export function LifeEventsModule() {
  return (
    <div className="space-y-6">
      {/* Event Pattern Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {lifeEventPatterns.map((pattern, index) => {
          const Icon = eventIcons[pattern.eventType] || UserPlus;
          const isPositive = pattern.trend > 0;

          return (
            <div 
              key={pattern.eventType}
              className="glass-card-hover p-5 animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-2.5 rounded-xl bg-primary/10">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div className={cn(
                  "flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full",
                  isPositive ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
                )}>
                  {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  <span>{Math.abs(pattern.trend)}%</span>
                </div>
              </div>

              <h4 className="font-medium mb-1">{pattern.eventType}</h4>
              <p className="text-xs text-muted-foreground mb-3">Age group: {pattern.ageGroup}</p>
              
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold font-mono">
                  {(pattern.frequency / 1000000).toFixed(2)}M
                </span>
                <span className="text-xs text-muted-foreground">events/year</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Forecast */}
        <div className="lg:col-span-2 glass-card p-6 animate-slide-up" style={{ animationDelay: '400ms' }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold">Update Demand Forecast</h3>
              <p className="text-sm text-muted-foreground">Monthly predictions by event type (in thousands)</p>
            </div>
            <div className="flex gap-4 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-chart-1" />
                <span className="text-muted-foreground">Education</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-chart-5" />
                <span className="text-muted-foreground">Marriage</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-chart-2" />
                <span className="text-muted-foreground">Employment</span>
              </div>
            </div>
          </div>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyForecast}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
                <XAxis 
                  dataKey="month" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickFormatter={(value) => `${value}K`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                  formatter={(value: number) => [`${value}K`, '']}
                />
                <Line 
                  type="monotone" 
                  dataKey="education" 
                  stroke="hsl(var(--chart-1))" 
                  strokeWidth={2}
                  dot={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="marriage" 
                  stroke="hsl(var(--chart-5))" 
                  strokeWidth={2}
                  dot={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="employment" 
                  stroke="hsl(var(--chart-2))" 
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Radar Chart */}
        <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '500ms' }}>
          <h3 className="text-lg font-semibold mb-2">Compliance Rate</h3>
          <p className="text-sm text-muted-foreground mb-6">Current vs Predicted</p>

          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis 
                  dataKey="event" 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
                />
                <PolarRadiusAxis 
                  angle={30} 
                  domain={[0, 100]}
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                />
                <Radar 
                  name="Current" 
                  dataKey="current" 
                  stroke="hsl(var(--chart-1))" 
                  fill="hsl(var(--chart-1))" 
                  fillOpacity={0.3}
                />
                <Radar 
                  name="Predicted" 
                  dataKey="predicted" 
                  stroke="hsl(var(--chart-2))" 
                  fill="hsl(var(--chart-2))" 
                  fillOpacity={0.3}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Overdue Updates */}
      <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '600ms' }}>
        <h3 className="text-lg font-semibold mb-2">Overdue Update Alerts</h3>
        <p className="text-sm text-muted-foreground mb-6">Populations requiring intervention</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-destructive/5 border border-destructive/20">
            <div className="flex items-center gap-2 mb-3">
              <Fingerprint className="w-5 h-5 text-destructive" />
              <span className="font-medium">Age 15+ Biometric</span>
            </div>
            <div className="text-2xl font-bold font-mono text-destructive mb-1">2.3M</div>
            <p className="text-xs text-muted-foreground">Children transitioned without update</p>
          </div>

          <div className="p-4 rounded-xl bg-warning/5 border border-warning/20">
            <div className="flex items-center gap-2 mb-3">
              <UserPlus className="w-5 h-5 text-warning" />
              <span className="font-medium">Elderly Refresh</span>
            </div>
            <div className="text-2xl font-bold font-mono text-warning mb-1">4.7M</div>
            <p className="text-xs text-muted-foreground">60+ population overdue 5 years</p>
          </div>

          <div className="p-4 rounded-xl bg-accent/5 border border-accent/20">
            <div className="flex items-center gap-2 mb-3">
              <Phone className="w-5 h-5 text-accent" />
              <span className="font-medium">Mobile Update</span>
            </div>
            <div className="text-2xl font-bold font-mono text-accent mb-1">8.1M</div>
            <p className="text-xs text-muted-foreground">Inactive mobile numbers detected</p>
          </div>

          <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
            <div className="flex items-center gap-2 mb-3">
              <GraduationCap className="w-5 h-5 text-primary" />
              <span className="font-medium">Student Migration</span>
            </div>
            <div className="text-2xl font-bold font-mono text-primary mb-1">1.8M</div>
            <p className="text-xs text-muted-foreground">College-age address mismatch</p>
          </div>
        </div>
      </div>
    </div>
  );
}
