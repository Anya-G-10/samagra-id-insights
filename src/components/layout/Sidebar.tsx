import { cn } from '@/lib/utils';
import { ModuleType } from '@/types/data';
import { 
  LayoutDashboard, 
  Target, 
  GitBranch, 
  CalendarClock, 
  Fingerprint, 
  SlidersHorizontal,
  Upload,
  ChevronLeft,
  ChevronRight,
  Database
} from 'lucide-react';

interface SidebarProps {
  activeModule: ModuleType;
  onModuleChange: (module: ModuleType) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

const modules = [
  { id: 'overview' as ModuleType, label: 'National Overview', icon: LayoutDashboard, description: 'KPIs & Trends' },
  { id: 'inclusion' as ModuleType, label: 'Inclusion Gap', icon: Target, description: 'Risk Prediction' },
  { id: 'migration' as ModuleType, label: 'Migration Intel', icon: GitBranch, description: 'Flow Analysis' },
  { id: 'life-events' as ModuleType, label: 'Life Events', icon: CalendarClock, description: 'Pattern Detection' },
  { id: 'biometric' as ModuleType, label: 'Biometric Quality', icon: Fingerprint, description: 'Fraud Alerts' },
  { id: 'policy' as ModuleType, label: 'Policy Simulator', icon: SlidersHorizontal, description: 'Impact Analysis' },
];

export function Sidebar({ activeModule, onModuleChange, isCollapsed, onToggleCollapse }: SidebarProps) {
  return (
    <aside 
      className={cn(
        "fixed left-0 top-0 z-40 h-screen flex flex-col",
        "bg-sidebar border-r border-sidebar-border",
        "transition-all duration-300 ease-in-out",
        isCollapsed ? "w-20" : "w-72"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
        <div className={cn("flex items-center gap-3", isCollapsed && "justify-center")}>
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Database className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-success rounded-full border-2 border-sidebar" />
          </div>
          {!isCollapsed && (
            <div className="animate-fade-in">
              <h1 className="font-bold text-lg text-sidebar-foreground">SamagraID</h1>
              <p className="text-xs text-muted-foreground">Intelligence System</p>
            </div>
          )}
        </div>
        <button
          onClick={onToggleCollapse}
          className={cn(
            "p-2 rounded-lg hover:bg-sidebar-accent transition-colors",
            "text-muted-foreground hover:text-sidebar-foreground",
            isCollapsed && "mx-auto"
          )}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {modules.map((module, index) => {
          const Icon = module.icon;
          const isActive = activeModule === module.id;
          
          return (
            <button
              key={module.id}
              onClick={() => onModuleChange(module.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-3 rounded-xl",
                "transition-all duration-200 group",
                isActive 
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-lg" 
                  : "text-sidebar-foreground hover:bg-sidebar-accent",
                isCollapsed && "justify-center px-2"
              )}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <Icon className={cn(
                "w-5 h-5 flex-shrink-0",
                isActive ? "text-sidebar-primary-foreground" : "text-muted-foreground group-hover:text-sidebar-foreground"
              )} />
              
              {!isCollapsed && (
                <div className="flex-1 text-left animate-fade-in">
                  <div className="font-medium text-sm">{module.label}</div>
                  <div className={cn(
                    "text-xs",
                    isActive ? "text-sidebar-primary-foreground/80" : "text-muted-foreground"
                  )}>
                    {module.description}
                  </div>
                </div>
              )}
              
              {isActive && !isCollapsed && (
                <div className="w-1.5 h-8 bg-accent rounded-full animate-scale-in" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Data Upload Section */}
      <div className="p-3 border-t border-sidebar-border">
        <button
          className={cn(
            "w-full flex items-center gap-3 px-3 py-3 rounded-xl",
            "bg-sidebar-accent/50 hover:bg-sidebar-accent",
            "text-sidebar-foreground transition-all duration-200",
            "border border-dashed border-sidebar-border hover:border-primary/50",
            isCollapsed && "justify-center px-2"
          )}
        >
          <Upload className="w-5 h-5 text-primary" />
          {!isCollapsed && (
            <div className="flex-1 text-left">
              <div className="font-medium text-sm">Upload Data</div>
              <div className="text-xs text-muted-foreground">CSV files</div>
            </div>
          )}
        </button>
      </div>

      {/* Footer */}
      {!isCollapsed && (
        <div className="p-4 border-t border-sidebar-border">
          <div className="glass-card p-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
              <span className="text-xs font-medium text-sidebar-foreground">System Status</span>
            </div>
            <p className="text-xs text-muted-foreground">All services operational</p>
            <p className="text-xs text-muted-foreground mt-1">Last sync: 2 mins ago</p>
          </div>
        </div>
      )}
    </aside>
  );
}
