import { useState } from 'react';
import { policySimulations } from '@/lib/mockData';
import { SlidersHorizontal, DollarSign, TrendingUp, Target, Play, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Slider } from '@/components/ui/slider';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  ZAxis,
  Cell,
} from 'recharts';

export function PolicyModule() {
  const [mobileCamps, setMobileCamps] = useState([300]);
  const [biometricAge, setBiometricAge] = useState([15]);
  const [budgetAllocation, setBudgetAllocation] = useState([50]);

  const estimatedCoverage = ((mobileCamps[0] / 500) * 3.2 + (15 / biometricAge[0]) * 2.1 + (budgetAllocation[0] / 100) * 4.5).toFixed(1);
  const estimatedCost = ((mobileCamps[0] * 0.25 + budgetAllocation[0] * 2.1) * 1000000).toFixed(0);
  const efficiency = ((parseFloat(estimatedCoverage) / parseFloat(estimatedCost)) * 100000000).toFixed(2);

  const comparisonData = [
    { 
      scenario: 'Mobile Camps', 
      coverage: mobileCamps[0] / 100 * 3.2, 
      cost: mobileCamps[0] * 0.25, 
      efficiency: (mobileCamps[0] / 100 * 3.2) / (mobileCamps[0] * 0.25) * 100 
    },
    { 
      scenario: 'Age Mandate', 
      coverage: (15 / biometricAge[0]) * 5.1, 
      cost: 89, 
      efficiency: ((15 / biometricAge[0]) * 5.1) / 89 * 100 
    },
    { 
      scenario: 'Budget Focus', 
      coverage: budgetAllocation[0] / 100 * 8.4, 
      cost: budgetAllocation[0] * 3.4, 
      efficiency: (budgetAllocation[0] / 100 * 8.4) / (budgetAllocation[0] * 3.4) * 100 
    },
  ];

  const scenarioScatter = policySimulations.map((sim, index) => ({
    x: sim.cost / 1000000,
    y: sim.coverageIncrease,
    z: sim.efficiency * 100,
    name: sim.scenario,
  }));

  return (
    <div className="space-y-6">
      {/* Simulation Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mobile Camps Slider */}
        <div className="glass-card p-6 animate-slide-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-primary/10">
              <SlidersHorizontal className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h4 className="font-medium">Mobile Enrollment Camps</h4>
              <p className="text-xs text-muted-foreground">Deploy additional units</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <Slider
              value={mobileCamps}
              onValueChange={setMobileCamps}
              max={1000}
              step={50}
              className="w-full"
            />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Units:</span>
              <span className="font-mono font-bold text-primary">+{mobileCamps[0]}</span>
            </div>
          </div>
        </div>

        {/* Biometric Age Mandate */}
        <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-accent/10">
              <Target className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h4 className="font-medium">Mandatory Biometric Age</h4>
              <p className="text-xs text-muted-foreground">Set transition threshold</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <Slider
              value={biometricAge}
              onValueChange={setBiometricAge}
              min={5}
              max={18}
              step={1}
              className="w-full"
            />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Age threshold:</span>
              <span className="font-mono font-bold text-accent">{biometricAge[0]} years</span>
            </div>
          </div>
        </div>

        {/* Budget Allocation */}
        <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '200ms' }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-success/10">
              <DollarSign className="w-5 h-5 text-success" />
            </div>
            <div>
              <h4 className="font-medium">Budget Allocation</h4>
              <p className="text-xs text-muted-foreground">High-risk area focus (%)</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <Slider
              value={budgetAllocation}
              onValueChange={setBudgetAllocation}
              max={100}
              step={5}
              className="w-full"
            />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Allocation:</span>
              <span className="font-mono font-bold text-success">{budgetAllocation[0]}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Simulation Results */}
      <div className="glass-card p-6 animate-slide-up gradient-border" style={{ animationDelay: '300ms' }}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold">Simulation Results</h3>
            <p className="text-sm text-muted-foreground">Projected impact of current parameters</p>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
              <Play className="w-4 h-4" />
              Run Simulation
            </button>
            <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
              <RotateCcw className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 rounded-xl bg-success/5 border border-success/20">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-success" />
              <span className="text-sm font-medium">Coverage Increase</span>
            </div>
            <div className="text-3xl font-bold font-mono text-success">+{estimatedCoverage}%</div>
            <p className="text-xs text-muted-foreground mt-1">Additional population covered</p>
          </div>

          <div className="p-4 rounded-xl bg-warning/5 border border-warning/20">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5 text-warning" />
              <span className="text-sm font-medium">Estimated Cost</span>
            </div>
            <div className="text-3xl font-bold font-mono text-warning">₹{(parseInt(estimatedCost) / 10000000).toFixed(1)}Cr</div>
            <p className="text-xs text-muted-foreground mt-1">Total implementation budget</p>
          </div>

          <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium">Efficiency Score</span>
            </div>
            <div className="text-3xl font-bold font-mono text-primary">{efficiency}</div>
            <p className="text-xs text-muted-foreground mt-1">Coverage per ₹1Cr spent</p>
          </div>
        </div>
      </div>

      {/* Comparison Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Strategy Comparison */}
        <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '400ms' }}>
          <h3 className="text-lg font-semibold mb-2">Strategy Comparison</h3>
          <p className="text-sm text-muted-foreground mb-6">Coverage increase vs cost (₹Cr)</p>

          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
                <XAxis 
                  dataKey="scenario" 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={11}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={11}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="coverage" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} name="Coverage %" />
                <Bar dataKey="cost" fill="hsl(var(--chart-4))" radius={[4, 4, 0, 0]} name="Cost (₹Cr)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Efficiency Scatter */}
        <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '500ms' }}>
          <h3 className="text-lg font-semibold mb-2">Cost-Benefit Analysis</h3>
          <p className="text-sm text-muted-foreground mb-6">Optimal strategy identification</p>

          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
                <XAxis 
                  type="number" 
                  dataKey="x" 
                  name="Cost"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={11}
                  label={{ value: 'Cost (₹Cr)', position: 'bottom', offset: 0, fill: 'hsl(var(--muted-foreground))' }}
                />
                <YAxis 
                  type="number" 
                  dataKey="y" 
                  name="Coverage"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={11}
                  label={{ value: 'Coverage %', angle: -90, position: 'left', fill: 'hsl(var(--muted-foreground))' }}
                />
                <ZAxis type="number" dataKey="z" range={[100, 500]} />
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
                          <p className="font-semibold mb-2">{data.name}</p>
                          <p>Cost: ₹{data.x.toFixed(0)}Cr</p>
                          <p>Coverage: +{data.y.toFixed(1)}%</p>
                          <p>Efficiency: {data.z.toFixed(0)}</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Scatter name="Scenarios" data={scenarioScatter}>
                  {scenarioScatter.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={`hsl(var(--chart-${(index % 5) + 1}))`}
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Preset Scenarios */}
      <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '600ms' }}>
        <h3 className="text-lg font-semibold mb-4">Preset Policy Scenarios</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {policySimulations.map((sim, index) => (
            <div 
              key={sim.scenario}
              className="p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer border border-transparent hover:border-primary/30"
            >
              <h4 className="font-medium mb-3">{sim.scenario}</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Coverage:</span>
                  <span className="font-mono text-success">+{sim.coverageIncrease}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cost:</span>
                  <span className="font-mono">₹{(sim.cost / 10000000).toFixed(0)}Cr</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Efficiency:</span>
                  <span className="font-mono text-primary">{(sim.efficiency * 100).toFixed(0)}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
