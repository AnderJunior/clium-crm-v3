import { useState } from 'react';
import { GlobalFilters } from '@/components/dashboard/GlobalFilters';
import { KPICards } from '@/components/dashboard/KPICards';
import { TimelineChart } from '@/components/dashboard/TimelineChart';
import { FunnelChart } from '@/components/dashboard/FunnelChart';
import { ResponseTimeCard } from '@/components/dashboard/ResponseTimeCard';
import { PerformanceCards } from '@/components/dashboard/PerformanceCards';
import { GoalProgress } from '@/components/dashboard/GoalProgress';
import { AIInsightsEnhanced } from '@/components/dashboard/AIInsightsEnhanced';

export default function Dashboard() {
  const [view, setView] = useState<'timeline' | 'funnel'>('timeline');

  return (
    <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Painel</h1>
          <p className="text-muted-foreground mt-1">
            O Clium não mostra dados. Ele ensina a tomar decisões.
          </p>
        </div>
      </div>

      {/* Global Filters */}
      <GlobalFilters view={view} onViewChange={setView} />

      {/* KPI Cards */}
      <KPICards />

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {view === 'timeline' ? <TimelineChart /> : <FunnelChart />}
        </div>
        <div>
          <ResponseTimeCard />
        </div>
      </div>

      {/* Goals */}
      <GoalProgress />

      {/* Performance Cards */}
      <PerformanceCards />

      {/* AI Insights - Enhanced Version */}
      <AIInsightsEnhanced />
    </div>
  );
}
