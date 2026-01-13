import { Bell, Search, Settings, User } from 'lucide-react';
import { ModuleType } from '@/types/data';

interface HeaderProps {
  activeModule: ModuleType;
  isCollapsed: boolean;
}

const moduleLabels: Record<ModuleType, { title: string; subtitle: string }> = {
  overview: { title: 'National Overview', subtitle: 'Real-time analytics and KPIs across the digital identity ecosystem' },
  inclusion: { title: 'Inclusion Gap Predictor', subtitle: 'AI-powered risk assessment for underserved populations' },
  migration: { title: 'Migration Intelligence', subtitle: 'Population movement patterns and flow analysis' },
  'life-events': { title: 'Life Events Engine', subtitle: 'Pattern recognition for demographic transitions' },
  biometric: { title: 'Biometric Quality & Fraud', subtitle: 'Anomaly detection and enrollment center monitoring' },
  policy: { title: 'Policy Impact Simulator', subtitle: 'What-if analysis for governance decisions' },
};

export function Header({ activeModule, isCollapsed }: HeaderProps) {
  const { title, subtitle } = moduleLabels[activeModule];

  return (
    <header 
      className="fixed top-0 right-0 z-30 h-16 bg-background/80 backdrop-blur-xl border-b border-border"
      style={{ left: isCollapsed ? '5rem' : '18rem' }}
    >
      <div className="h-full px-6 flex items-center justify-between">
        {/* Title Section */}
        <div>
          <h2 className="text-lg font-semibold text-foreground">{title}</h2>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search across modules..."
              className="w-64 h-9 pl-10 pr-4 text-sm bg-secondary rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all"
            />
          </div>

          {/* Notifications */}
          <button className="relative p-2 rounded-lg hover:bg-secondary transition-colors">
            <Bell className="w-5 h-5 text-muted-foreground" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
          </button>

          {/* Settings */}
          <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
            <Settings className="w-5 h-5 text-muted-foreground" />
          </button>

          {/* User */}
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-secondary transition-colors">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <User className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-sm font-medium">Admin</span>
          </button>
        </div>
      </div>
    </header>
  );
}
