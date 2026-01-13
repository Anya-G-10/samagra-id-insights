import { biometricAnomalies } from '@/lib/mockData';
import { AlertTriangle, Shield, Clock, MapPin, Activity, XCircle, AlertCircle, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ComposedChart,
  Line,
  Area,
} from 'recharts';

const centerQualityData = [
  { center: 'EC-MH-4521', quality: 42, alerts: 12, throughput: 890 },
  { center: 'EC-DL-0012', quality: 51, alerts: 8, throughput: 1240 },
  { center: 'EC-UP-2341', quality: 68, alerts: 5, throughput: 670 },
  { center: 'EC-BR-1122', quality: 73, alerts: 4, throughput: 520 },
  { center: 'EC-KA-3344', quality: 89, alerts: 1, throughput: 980 },
  { center: 'EC-TN-5566', quality: 85, alerts: 2, throughput: 1120 },
];

const dailyAnomalies = [
  { day: 'Mon', detected: 23, resolved: 18, pending: 5 },
  { day: 'Tue', detected: 31, resolved: 25, pending: 6 },
  { day: 'Wed', detected: 18, resolved: 15, pending: 3 },
  { day: 'Thu', detected: 42, resolved: 28, pending: 14 },
  { day: 'Fri', detected: 35, resolved: 30, pending: 5 },
  { day: 'Sat', detected: 15, resolved: 12, pending: 3 },
  { day: 'Sun', detected: 8, resolved: 7, pending: 1 },
];

const getSeverityIcon = (severity: string) => {
  switch (severity) {
    case 'critical': return XCircle;
    case 'warning': return AlertCircle;
    default: return Info;
  }
};

const getSeverityStyles = (severity: string) => {
  switch (severity) {
    case 'critical': 
      return { bg: 'bg-destructive/10', border: 'border-destructive/30', text: 'text-destructive' };
    case 'warning': 
      return { bg: 'bg-warning/10', border: 'border-warning/30', text: 'text-warning' };
    default: 
      return { bg: 'bg-accent/10', border: 'border-accent/30', text: 'text-accent' };
  }
};

export function BiometricModule() {
  const criticalCount = biometricAnomalies.filter(a => a.severity === 'critical').length;
  const warningCount = biometricAnomalies.filter(a => a.severity === 'warning').length;

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-card p-5 animate-slide-up">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-destructive/10">
              <XCircle className="w-5 h-5 text-destructive" />
            </div>
            <span className="stat-label">Critical Alerts</span>
          </div>
          <div className="stat-value text-destructive">{criticalCount}</div>
          <p className="text-xs text-muted-foreground mt-2">Requires immediate action</p>
        </div>

        <div className="glass-card p-5 animate-slide-up" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-warning/10">
              <AlertTriangle className="w-5 h-5 text-warning" />
            </div>
            <span className="stat-label">Warnings</span>
          </div>
          <div className="stat-value text-warning">{warningCount}</div>
          <p className="text-xs text-muted-foreground mt-2">Under investigation</p>
        </div>

        <div className="glass-card p-5 animate-slide-up" style={{ animationDelay: '200ms' }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-success/10">
              <Shield className="w-5 h-5 text-success" />
            </div>
            <span className="stat-label">Centers Healthy</span>
          </div>
          <div className="stat-value text-success">94.2%</div>
          <p className="text-xs text-muted-foreground mt-2">Meeting quality standards</p>
        </div>

        <div className="glass-card p-5 animate-slide-up" style={{ animationDelay: '300ms' }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-primary/10">
              <Activity className="w-5 h-5 text-primary" />
            </div>
            <span className="stat-label">Isolation Forest</span>
          </div>
          <div className="stat-value text-primary">Active</div>
          <p className="text-xs text-muted-foreground mt-2">ML anomaly detection</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Alert Feed */}
        <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '400ms' }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold">Live Fraud Alerts</h3>
              <p className="text-sm text-muted-foreground">Real-time anomaly detection feed</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
              <span className="text-xs text-muted-foreground">Monitoring active</span>
            </div>
          </div>

          <div className="space-y-3 max-h-[400px] overflow-y-auto">
            {biometricAnomalies.map((anomaly, index) => {
              const Icon = getSeverityIcon(anomaly.severity);
              const styles = getSeverityStyles(anomaly.severity);

              return (
                <div 
                  key={`${anomaly.centerId}-${index}`}
                  className={cn(
                    "p-4 rounded-xl border transition-all duration-200",
                    "hover:border-primary/30 cursor-pointer",
                    styles.bg, styles.border
                  )}
                >
                  <div className="flex items-start gap-3">
                    <Icon className={cn("w-5 h-5 mt-0.5", styles.text)} />
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-sm">{anomaly.anomalyType}</span>
                        <span className={cn(
                          "text-xs font-medium px-2 py-0.5 rounded-full",
                          styles.bg, styles.text
                        )}>
                          {anomaly.severity}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span className="font-mono">{anomaly.centerId}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{anomaly.date}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">Affected records:</span>
                        <span className="text-xs font-mono font-medium">{anomaly.count}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Center Quality Scores */}
        <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '500ms' }}>
          <h3 className="text-lg font-semibold mb-2">Enrollment Center Quality</h3>
          <p className="text-sm text-muted-foreground mb-6">Quality score vs alert count</p>

          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={centerQualityData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
                <XAxis 
                  type="number" 
                  domain={[0, 100]}
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={11}
                />
                <YAxis 
                  type="category"
                  dataKey="center" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={11}
                  width={90}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Bar 
                  dataKey="quality" 
                  fill="hsl(var(--chart-1))" 
                  radius={[0, 4, 4, 0]}
                  name="Quality Score"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Centers below threshold (70%):</span>
              <span className="font-mono font-medium text-warning">3</span>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Anomaly Trend */}
      <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '600ms' }}>
        <h3 className="text-lg font-semibold mb-2">Weekly Anomaly Resolution</h3>
        <p className="text-sm text-muted-foreground mb-6">Detection vs resolution rate</p>

        <div className="h-[250px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={dailyAnomalies}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
              <XAxis 
                dataKey="day" 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))', 
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="detected" 
                fill="hsl(var(--chart-6) / 0.2)" 
                stroke="hsl(var(--chart-6))"
                name="Detected"
              />
              <Line 
                type="monotone" 
                dataKey="resolved" 
                stroke="hsl(var(--chart-3))" 
                strokeWidth={2}
                name="Resolved"
              />
              <Bar 
                dataKey="pending" 
                fill="hsl(var(--chart-4))" 
                radius={[4, 4, 0, 0]}
                name="Pending"
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
