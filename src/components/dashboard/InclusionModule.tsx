import { inclusionRiskData } from '@/lib/mockData';
import { AlertTriangle, MapPin, TrendingDown, Users, Target, Download } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

export function InclusionModule() {
  const highRiskCount = inclusionRiskData.filter(d => d.riskLevel === 'high').length;
  const mediumRiskCount = inclusionRiskData.filter(d => d.riskLevel === 'medium').length;
  const lowRiskCount = inclusionRiskData.filter(d => d.riskLevel === 'low').length;

  const scatterData = inclusionRiskData.map(d => ({
    x: d.enrollmentPenetration,
    y: d.updateFrequency,
    z: d.riskScore * 100,
    ...d
  }));

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high': return 'hsl(var(--destructive))';
      case 'medium': return 'hsl(var(--warning))';
      default: return 'hsl(var(--success))';
    }
  };

  return (
    <div className="space-y-6">
      {/* Risk Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-card p-5 animate-slide-up">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-destructive/10">
              <AlertTriangle className="w-5 h-5 text-destructive" />
            </div>
            <span className="stat-label">High Risk PINs</span>
          </div>
          <div className="stat-value text-destructive">{highRiskCount}</div>
          <p className="text-xs text-muted-foreground mt-2">Requires immediate intervention</p>
        </div>

        <div className="glass-card p-5 animate-slide-up" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-warning/10">
              <TrendingDown className="w-5 h-5 text-warning" />
            </div>
            <span className="stat-label">Medium Risk PINs</span>
          </div>
          <div className="stat-value text-warning">{mediumRiskCount}</div>
          <p className="text-xs text-muted-foreground mt-2">Monitoring required</p>
        </div>

        <div className="glass-card p-5 animate-slide-up" style={{ animationDelay: '200ms' }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-success/10">
              <Users className="w-5 h-5 text-success" />
            </div>
            <span className="stat-label">Low Risk PINs</span>
          </div>
          <div className="stat-value text-success">{lowRiskCount}</div>
          <p className="text-xs text-muted-foreground mt-2">Healthy enrollment rate</p>
        </div>

        <div className="glass-card p-5 animate-slide-up" style={{ animationDelay: '300ms' }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-primary/10">
              <Target className="w-5 h-5 text-primary" />
            </div>
            <span className="stat-label">ML Model Accuracy</span>
          </div>
          <div className="stat-value text-primary">94.2%</div>
          <p className="text-xs text-muted-foreground mt-2">XGBoost classifier</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risk Scatter Plot */}
        <div className="lg:col-span-2 glass-card p-6 animate-slide-up" style={{ animationDelay: '400ms' }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold">Inclusion Risk Matrix</h3>
              <p className="text-sm text-muted-foreground">Enrollment penetration vs Update frequency</p>
            </div>
            <div className="flex gap-3">
              {['high', 'medium', 'low'].map((level) => (
                <div key={level} className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: getRiskColor(level) }}
                  />
                  <span className="text-xs text-muted-foreground capitalize">{level}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
                <XAxis 
                  type="number" 
                  dataKey="x" 
                  name="Enrollment Penetration"
                  domain={[60, 100]}
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  label={{ value: 'Enrollment Penetration (%)', position: 'bottom', offset: 0, fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis 
                  type="number" 
                  dataKey="y" 
                  name="Update Frequency"
                  domain={[0, 1]}
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  label={{ value: 'Update Frequency', angle: -90, position: 'left', fill: 'hsl(var(--muted-foreground))' }}
                />
                <Tooltip 
                  cursor={{ strokeDasharray: '3 3' }}
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="glass-card p-3 text-sm">
                          <p className="font-semibold">{data.pinCode}</p>
                          <p className="text-muted-foreground">{data.district}, {data.state}</p>
                          <div className="mt-2 space-y-1">
                            <p>Risk Score: <span className="font-mono">{(data.riskScore * 100).toFixed(1)}%</span></p>
                            <p>Enrollment: <span className="font-mono">{data.enrollmentPenetration}%</span></p>
                            <p>Update Freq: <span className="font-mono">{data.updateFrequency.toFixed(2)}</span></p>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Scatter name="PIN Codes" data={scatterData}>
                  {scatterData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={getRiskColor(entry.riskLevel)}
                      fillOpacity={0.7}
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* High Risk PIN List */}
        <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '500ms' }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold">High Risk Locations</h3>
              <p className="text-sm text-muted-foreground">Priority intervention areas</p>
            </div>
            <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
              <Download className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>

          <div className="space-y-3 max-h-[400px] overflow-y-auto">
            {inclusionRiskData
              .filter(d => d.riskLevel === 'high' || d.riskLevel === 'medium')
              .sort((a, b) => b.riskScore - a.riskScore)
              .map((pin, index) => (
                <div 
                  key={pin.pinCode}
                  className={cn(
                    "p-4 rounded-xl border transition-all duration-200",
                    "hover:border-primary/30 cursor-pointer",
                    pin.riskLevel === 'high' 
                      ? "bg-destructive/5 border-destructive/20" 
                      : "bg-warning/5 border-warning/20"
                  )}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <MapPin className={cn(
                        "w-4 h-4",
                        pin.riskLevel === 'high' ? "text-destructive" : "text-warning"
                      )} />
                      <span className="font-mono font-semibold">{pin.pinCode}</span>
                    </div>
                    <span className={cn(
                      "text-xs font-medium px-2 py-1 rounded-full",
                      pin.riskLevel === 'high' 
                        ? "bg-destructive/10 text-destructive" 
                        : "bg-warning/10 text-warning"
                    )}>
                      {(pin.riskScore * 100).toFixed(0)}% risk
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {pin.district}, {pin.state}
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-muted-foreground">Coverage</span>
                      <p className="font-mono font-medium">{pin.enrollmentPenetration}%</p>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Activity</span>
                      <p className="font-mono font-medium">{(pin.updateFrequency * 100).toFixed(1)}%</p>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '600ms' }}>
        <h3 className="text-lg font-semibold mb-4">AI-Powered Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
            <h4 className="font-medium mb-2 text-primary">Mobile Enrollment Camps</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Deploy 12 mobile units to Bihar (Madhubani) for 2-week intensive enrollment drive
            </p>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono bg-primary/10 px-2 py-1 rounded">Est. Impact: +45K enrollments</span>
            </div>
          </div>
          
          <div className="p-4 rounded-xl bg-accent/5 border border-accent/20">
            <h4 className="font-medium mb-2 text-accent">Community Outreach</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Partner with local NGOs in Meghalaya for door-to-door awareness campaigns
            </p>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono bg-accent/10 px-2 py-1 rounded">Est. Impact: +28K enrollments</span>
            </div>
          </div>
          
          <div className="p-4 rounded-xl bg-success/5 border border-success/20">
            <h4 className="font-medium mb-2 text-success">Infrastructure Upgrade</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Add 3 permanent enrollment centers in Odisha (Mayurbhanj) to improve accessibility
            </p>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono bg-success/10 px-2 py-1 rounded">Est. Impact: +62K enrollments</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
