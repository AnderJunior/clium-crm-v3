import { cn } from '@/lib/utils';
import { AlertTriangle } from 'lucide-react';

interface FunnelStage {
  name: string;
  count: number;
  value?: number;
  conversionRate: number;
  color: string;
  hasBottleneck?: boolean;
}

const stages: FunnelStage[] = [
  { name: 'Leads Totais', count: 247, conversionRate: 100, color: 'bg-chart-gray' },
  { name: 'Interessados', count: 183, conversionRate: 74, color: 'bg-chart-orange' },
  { name: 'Qualificados', count: 98, value: 294000, conversionRate: 54, color: 'bg-chart-green', hasBottleneck: true },
  { name: 'Proposta', count: 56, value: 189500, conversionRate: 57, color: 'bg-chart-blue' },
  { name: 'Negociação', count: 42, value: 126000, conversionRate: 75, color: 'bg-chart-yellow' },
  { name: 'Vendas', count: 18, value: 87200, conversionRate: 43, color: 'bg-success' },
];

export function FunnelChart() {
  const maxCount = stages[0].count;

  return (
    <div className="chart-container animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Funil de Conversão</h3>
          <p className="text-sm text-muted-foreground">Taxa de conversão por etapa</p>
        </div>
      </div>

      <div className="space-y-3">
        {stages.map((stage, index) => {
          const widthPercent = (stage.count / maxCount) * 100;
          const isFirst = index === 0;
          const prevStage = stages[index - 1];
          const dropRate = prevStage ? Math.round((1 - stage.count / prevStage.count) * 100) : 0;

          return (
            <div key={stage.name} className="funnel-stage group">
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-foreground">{stage.name}</span>
                  {stage.hasBottleneck && (
                    <div className="flex items-center gap-1 badge-danger">
                      <AlertTriangle className="w-3 h-3" />
                      <span>Gargalo</span>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="font-semibold text-foreground">{stage.count}</span>
                  {!isFirst && (
                    <span className={cn(
                      'text-xs px-2 py-0.5 rounded-full',
                      dropRate > 40 ? 'bg-destructive/10 text-destructive' : 'bg-muted text-muted-foreground'
                    )}>
                      -{dropRate}%
                    </span>
                  )}
                  {stage.value && (
                    <span className="text-muted-foreground">
                      R$ {stage.value.toLocaleString('pt-BR')}
                    </span>
                  )}
                </div>
              </div>
              
              <div className="relative h-10 bg-muted rounded-lg overflow-hidden">
                <div
                  className={cn('h-full rounded-lg transition-all duration-500', stage.color)}
                  style={{ width: `${widthPercent}%` }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-bold text-foreground">
                    {stage.conversionRate}%
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
