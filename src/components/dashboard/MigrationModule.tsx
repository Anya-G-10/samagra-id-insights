import { migrationFlows } from '@/lib/mockData';
import { ArrowRight, TrendingUp, Users, AlertCircle, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Sankey,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';

export function MigrationModule() {
  const totalMigration = migrationFlows.reduce((acc, flow) => acc + flow.count, 0);
  const seasonalMigration = migrationFlows.filter(f => f.seasonal).reduce((acc, flow) => acc + flow.count, 0);
  const permanentMigration = totalMigration - seasonalMigration;

  const topCorridors = [...migrationFlows]
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const monthlyTrends = [
    { month: 'Jan', migration: 620000, seasonal: 380000 },
    { month: 'Feb', migration: 580000, seasonal: 320000 },
    { month: 'Mar', migration: 890000, seasonal: 520000 },
    { month: 'Apr', migration: 1120000, seasonal: 780000 },
    { month: 'May', migration: 1340000, seasonal: 920000 },
    { month: 'Jun', migration: 980000, seasonal: 580000 },
    { month: 'Jul', migration: 720000, seasonal: 340000 },
    { month: 'Aug', migration: 680000, seasonal: 280000 },
    { month: 'Sep', migration: 940000, seasonal: 520000 },
    { month: 'Oct', migration: 1180000, seasonal: 680000 },
    { month: 'Nov', migration: 1420000, seasonal: 890000 },
    { month: 'Dec', migration: 780000, seasonal: 420000 },
  ];

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-card p-5 animate-slide-up">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-primary/10">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <span className="stat-label">Total Migration</span>
          </div>
          <div className="stat-value">{(totalMigration / 1000000).toFixed(2)}M</div>
          <p className="text-xs text-muted-foreground mt-2">Address changes recorded</p>
        </div>

        <div className="glass-card p-5 animate-slide-up" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-warning/10">
              <Calendar className="w-5 h-5 text-warning" />
            </div>
            <span className="stat-label">Seasonal</span>
          </div>
          <div className="stat-value text-warning">{(seasonalMigration / 1000000).toFixed(2)}M</div>
          <p className="text-xs text-muted-foreground mt-2">{((seasonalMigration / totalMigration) * 100).toFixed(1)}% of total</p>
        </div>

        <div className="glass-card p-5 animate-slide-up" style={{ animationDelay: '200ms' }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-accent/10">
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
            <span className="stat-label">Permanent</span>
          </div>
          <div className="stat-value text-accent">{(permanentMigration / 1000000).toFixed(2)}M</div>
          <p className="text-xs text-muted-foreground mt-2">{((permanentMigration / totalMigration) * 100).toFixed(1)}% of total</p>
        </div>

        <div className="glass-card p-5 animate-slide-up" style={{ animationDelay: '300ms' }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-destructive/10">
              <AlertCircle className="w-5 h-5 text-destructive" />
            </div>
            <span className="stat-label">Anomalies</span>
          </div>
          <div className="stat-value text-destructive">23</div>
          <p className="text-xs text-muted-foreground mt-2">Unusual spikes detected</p>
        </div>
      </div>

      {/* Migration Flow Visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Corridors */}
        <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '400ms' }}>
          <h3 className="text-lg font-semibold mb-2">Top Migration Corridors</h3>
          <p className="text-sm text-muted-foreground mb-6">Inter-state movement patterns</p>
          
          <div className="space-y-4">
            {topCorridors.map((flow, index) => (
              <div key={`${flow.origin}-${flow.destination}`} className="relative">
                <div className="flex items-center gap-4">
                  <span className="w-6 text-sm font-mono text-muted-foreground">{index + 1}</span>
                  
                  <div className="flex-1 flex items-center gap-3">
                    <div className="flex-1 text-right">
                      <span className="text-sm font-medium">{flow.origin}</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-secondary rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-primary to-accent"
                          style={{ width: `${(flow.count / topCorridors[0].count) * 100}%` }}
                        />
                      </div>
                      <ArrowRight className="w-4 h-4 text-primary" />
                      <div className="w-16 h-2 bg-secondary rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-accent to-primary"
                          style={{ width: `${(flow.count / topCorridors[0].count) * 100}%` }}
                        />
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <span className="text-sm font-medium">{flow.destination}</span>
                    </div>
                  </div>
                  
                  <div className="text-right w-24">
                    <span className="text-sm font-mono font-medium">
                      {(flow.count / 1000).toFixed(0)}K
                    </span>
                    {flow.seasonal && (
                      <span className="ml-2 text-xs text-warning">⚡</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-border">
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="text-warning">⚡</span>
                <span>Seasonal migration pattern</span>
              </div>
            </div>
          </div>
        </div>

        {/* Monthly Trends */}
        <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '500ms' }}>
          <h3 className="text-lg font-semibold mb-2">Monthly Migration Trends</h3>
          <p className="text-sm text-muted-foreground mb-6">Seasonal vs permanent patterns</p>
          
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
                <XAxis 
                  dataKey="month" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                  formatter={(value: number) => [`${(value / 1000).toFixed(0)}K`, '']}
                />
                <Bar 
                  dataKey="migration" 
                  fill="hsl(var(--chart-1))" 
                  radius={[4, 4, 0, 0]}
                  name="Total Migration"
                />
                <Bar 
                  dataKey="seasonal" 
                  fill="hsl(var(--chart-4))" 
                  radius={[4, 4, 0, 0]}
                  name="Seasonal"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Origin-Destination Matrix */}
      <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '600ms' }}>
        <h3 className="text-lg font-semibold mb-2">Origin-Destination Matrix</h3>
        <p className="text-sm text-muted-foreground mb-6">Heat map of inter-state flows</p>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="p-3 text-left font-medium text-muted-foreground">Origin ↓ / Destination →</th>
                {['Maharashtra', 'Delhi', 'Gujarat', 'Karnataka', 'Tamil Nadu'].map((state) => (
                  <th key={state} className="p-3 text-center font-medium text-muted-foreground">{state}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {['Bihar', 'UP', 'Rajasthan', 'Odisha', 'Jharkhand'].map((origin) => (
                <tr key={origin} className="border-b border-border/50">
                  <td className="p-3 font-medium">{origin}</td>
                  {['Maharashtra', 'Delhi', 'Gujarat', 'Karnataka', 'Tamil Nadu'].map((dest) => {
                    const value = Math.floor(Math.random() * 500) + 50;
                    const intensity = value / 550;
                    return (
                      <td key={dest} className="p-3 text-center">
                        <div 
                          className="px-2 py-1 rounded font-mono text-xs"
                          style={{ 
                            backgroundColor: `hsl(var(--primary) / ${intensity * 0.3})`,
                            color: intensity > 0.5 ? 'hsl(var(--primary-foreground))' : 'inherit'
                          }}
                        >
                          {value}K
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
