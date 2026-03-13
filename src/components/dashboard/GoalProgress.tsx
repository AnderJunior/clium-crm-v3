import { Target, Calendar, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface GoalData {
  type: 'quantity' | 'value';
  target: number;
  current: number;
  daysRemaining: number;
}

const goals: GoalData[] = [
  { type: 'quantity', target: 30, current: 18, daysRemaining: 12 },
  { type: 'value', target: 150000, current: 87200, daysRemaining: 12 },
];

function getProgressColor(percentage: number) {
  if (percentage < 40) return 'from-destructive to-destructive';
  if (percentage < 70) return 'from-destructive via-warning to-warning';
  return 'from-destructive via-warning to-success';
}

function formatValue(value: number, type: 'quantity' | 'value') {
  if (type === 'quantity') return value.toString();
  return `R$ ${value.toLocaleString('pt-BR')}`;
}

function getDynamicMessage(current: number, target: number, daysRemaining: number, type: 'quantity' | 'value') {
  const remaining = target - current;
  const percentage = (current / target) * 100;
  
  if (percentage >= 100) {
    return '🎉 Meta atingida! Parabéns!';
  }
  
  if (type === 'quantity') {
    const perDay = Math.ceil(remaining / daysRemaining);
    return `Faltam ${remaining} vendas em ${daysRemaining} dias (${perDay}/dia)`;
  }
  
  return `Faltam ${formatValue(remaining, type)} para atingir a meta em ${daysRemaining} dias.`;
}

interface GoalCardProps {
  goal: GoalData;
}

function GoalCard({ goal }: GoalCardProps) {
  const percentage = Math.min((goal.current / goal.target) * 100, 100);
  const progressColor = getProgressColor(percentage);
  const message = getDynamicMessage(goal.current, goal.target, goal.daysRemaining, goal.type);

  return (
    <div className="kpi-card animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <Target className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h4 className="text-sm font-medium text-foreground">
              Meta de {goal.type === 'quantity' ? 'Vendas' : 'Receita'}
            </h4>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="w-3 h-3" />
              <span>{goal.daysRemaining} dias restantes</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-foreground">{percentage.toFixed(0)}%</p>
          <p className="text-xs text-muted-foreground">atingido</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative h-4 bg-muted rounded-full overflow-hidden mb-3">
        <div
          className={cn('h-full rounded-full bg-gradient-to-r transition-all duration-700', progressColor)}
          style={{ width: `${percentage}%` }}
        />
        <div 
          className="absolute top-0 h-full w-px bg-foreground/30"
          style={{ left: `${Math.min(percentage, 100)}%` }}
        />
      </div>

      {/* Values */}
      <div className="flex items-center justify-between text-sm mb-3">
        <span className="text-muted-foreground">
          Atual: <span className="font-medium text-foreground">{formatValue(goal.current, goal.type)}</span>
        </span>
        <span className="text-muted-foreground">
          Meta: <span className="font-medium text-foreground">{formatValue(goal.target, goal.type)}</span>
        </span>
      </div>

      {/* Dynamic Message */}
      <div className={cn(
        'p-3 rounded-lg text-sm',
        percentage >= 100 ? 'bg-success/10 text-success' : 'bg-primary/5 text-foreground'
      )}>
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 flex-shrink-0" />
          <span>{message}</span>
        </div>
      </div>
    </div>
  );
}

export function GoalProgress() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {goals.map((goal, index) => (
        <GoalCard key={index} goal={goal} />
      ))}
    </div>
  );
}
