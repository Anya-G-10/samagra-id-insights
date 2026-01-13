import { useState } from 'react';
import { ModuleType } from '@/types/data';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { OverviewModule } from '@/components/dashboard/OverviewModule';
import { InclusionModule } from '@/components/dashboard/InclusionModule';
import { MigrationModule } from '@/components/dashboard/MigrationModule';
import { LifeEventsModule } from '@/components/dashboard/LifeEventsModule';
import { BiometricModule } from '@/components/dashboard/BiometricModule';
import { PolicyModule } from '@/components/dashboard/PolicyModule';
import { cn } from '@/lib/utils';

const Index = () => {
  const [activeModule, setActiveModule] = useState<ModuleType>('overview');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderModule = () => {
    switch (activeModule) {
      case 'overview':
        return <OverviewModule />;
      case 'inclusion':
        return <InclusionModule />;
      case 'migration':
        return <MigrationModule />;
      case 'life-events':
        return <LifeEventsModule />;
      case 'biometric':
        return <BiometricModule />;
      case 'policy':
        return <PolicyModule />;
      default:
        return <OverviewModule />;
    }
  };

  return (
    <div className="min-h-screen bg-background bg-grid-pattern bg-grid">
      {/* Background gradient overlay */}
      <div className="fixed inset-0 bg-gradient-radial from-primary/5 via-transparent to-transparent pointer-events-none" />
      
      {/* Sidebar */}
      <Sidebar 
        activeModule={activeModule}
        onModuleChange={setActiveModule}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      {/* Header */}
      <Header activeModule={activeModule} isCollapsed={sidebarCollapsed} />

      {/* Main Content */}
      <main 
        className={cn(
          "pt-20 pb-8 px-6 transition-all duration-300",
          sidebarCollapsed ? "ml-20" : "ml-72"
        )}
      >
        <div className="max-w-[1600px] mx-auto">
          {renderModule()}
        </div>
      </main>
    </div>
  );
};

export default Index;
