import { cn } from '@/lib/utils';
import { KPIData } from '@/types/data';
import { TrendingUp, TrendingDown, Minus, LucideIcon } from 'lucide-react';

interface KPICardProps {
  data: KPIData;
  icon: LucideIcon;
  delay?: number;
}

export function KPICard({ data, icon: Icon, delay = 0 }: KPICardProps) {
  const TrendIcon = data.trend === 'up' ? TrendingUp : data.trend === 'down' ? TrendingDown : Minus;
  const isPositive = data.trend === 'up' && (data.change ?? 0) > 0;
  const isNegative = data.trend === 'down' || (data.change ?? 0) < 0;

  return (
    <div 
      className="glass-card-hover p-5 animate-slide-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-2.5 rounded-xl bg-primary/10">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        {data.change !== undefined && (
          <div className={cn(
            "flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full",
            isPositive && "bg-success/10 text-success",
            isNegative && "bg-destructive/10 text-destructive",
            !isPositive && !isNegative && "bg-muted text-muted-foreground"
          )}>
            <TrendIcon className="w-3 h-3" />
            <span>{Math.abs(data.change)}%</span>
          </div>
        )}
      </div>
      
      <div className="stat-value text-foreground mb-1">{data.value}</div>
      <div className="stat-label">{data.label}</div>
      
      {data.changeLabel && (
        <div className="mt-3 text-xs text-muted-foreground">
          {data.changeLabel}
        </div>
      )}
    </div>
  );
}
