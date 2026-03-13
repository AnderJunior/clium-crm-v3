import { Users, UserCheck, Target, Trophy, UserX, TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface KPICardProps {
  title: string;
  value: string | number;
  subValue?: string;
  change?: number;
  icon: React.ElementType;
  iconColor?: string;
  iconBg?: string;
}

function KPICard({ title, value, subValue, change, icon: Icon, iconColor = 'text-primary', iconBg = 'bg-primary/10' }: KPICardProps) {
  const isPositive = change && change > 0;
  const isNegative = change && change < 0;

  return (
    <div className="kpi-card animate-fade-in">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">{title}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-foreground animate-count-up">{value}</span>
            {subValue && (
              <span className="text-sm text-muted-foreground">{subValue}</span>
            )}
          </div>
          {change !== undefined && (
            <div className={cn(
              'flex items-center gap-1 text-xs font-medium',
              isPositive && 'text-success',
              isNegative && 'text-destructive',
              !isPositive && !isNegative && 'text-muted-foreground'
            )}>
              {isPositive ? <TrendingUp className="w-3 h-3" /> : isNegative ? <TrendingDown className="w-3 h-3" /> : null}
              <span>{isPositive && '+'}{change}% vs período anterior</span>
            </div>
          )}
        </div>
        <div className={cn('p-3 rounded-xl', iconBg)}>
          <Icon className={cn('w-5 h-5', iconColor)} />
        </div>
      </div>
    </div>
  );
}

export function KPICards() {
  const kpis = [
    {
      title: 'Novos Contatos',
      value: 247,
      change: 12,
      icon: Users,
      iconColor: 'text-chart-gray',
      iconBg: 'bg-muted',
    },
    {
      title: 'Leads Engajados',
      value: 183,
      subValue: '74%',
      change: 8,
      icon: UserCheck,
      iconColor: 'text-accent',
      iconBg: 'bg-accent/10',
    },
    {
      title: 'Oportunidades',
      value: 42,
      subValue: 'R$ 189.500',
      change: 15,
      icon: Target,
      iconColor: 'text-primary',
      iconBg: 'bg-primary/10',
    },
    {
      title: 'Vendas Ganhas',
      value: 18,
      subValue: 'R$ 87.200',
      change: 23,
      icon: Trophy,
      iconColor: 'text-success',
      iconBg: 'bg-success/10',
    },
    {
      title: 'Descartados',
      value: 31,
      change: -5,
      icon: UserX,
      iconColor: 'text-destructive',
      iconBg: 'bg-destructive/10',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {kpis.map((kpi, index) => (
        <KPICard
          key={index}
          {...kpi}
        />
      ))}
    </div>
  );
}
