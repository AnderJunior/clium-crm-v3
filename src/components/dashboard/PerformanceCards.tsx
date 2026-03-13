import { Trophy, Star, TrendingUp, Clock, Target, DollarSign } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Seller {
  id: string;
  name: string;
  avatar: string;
  leads: number;
  conversion: number;
  sales: number;
  revenue: number;
  responseTime: number;
  rank?: 1 | 2 | 3;
}

const sellers: Seller[] = [
  { id: '1', name: 'Carlos Silva', avatar: 'CS', leads: 68, conversion: 32, sales: 8, revenue: 34500, responseTime: 8, rank: 1 },
  { id: '2', name: 'Ana Paula', avatar: 'AP', leads: 52, conversion: 28, sales: 6, revenue: 28200, responseTime: 12, rank: 2 },
  { id: '3', name: 'Roberto Lima', avatar: 'RL', leads: 45, conversion: 22, sales: 4, revenue: 18500, responseTime: 25, rank: 3 },
  { id: '4', name: 'Mariana Costa', avatar: 'MC', leads: 42, conversion: 18, sales: 3, revenue: 12000, responseTime: 15 },
];

function getRankStyle(rank?: 1 | 2 | 3) {
  switch (rank) {
    case 1: return 'rank-gold';
    case 2: return 'rank-silver';
    case 3: return 'rank-bronze';
    default: return 'bg-muted text-muted-foreground';
  }
}

function getRankIcon(rank?: 1 | 2 | 3) {
  if (rank === 1) return <Trophy className="w-4 h-4" />;
  if (rank) return <Star className="w-4 h-4" />;
  return null;
}

interface PerformanceCardProps {
  seller: Seller;
  className?: string;
}

function PerformanceCard({ seller, className }: PerformanceCardProps) {
  return (
    <div className={cn('performance-card animate-fade-in', className)}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-lg font-semibold text-primary">{seller.avatar}</span>
            </div>
            {seller.rank && (
              <div className={cn(
                'absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center',
                getRankStyle(seller.rank)
              )}>
                {getRankIcon(seller.rank)}
              </div>
            )}
          </div>
          <div>
            <h4 className="font-semibold text-foreground">{seller.name}</h4>
            {seller.rank && (
              <span className="text-xs text-muted-foreground">
                Top {seller.rank} do período
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Target className="w-3.5 h-3.5" />
            <span className="text-xs">Leads</span>
          </div>
          <p className="text-lg font-bold text-foreground">{seller.leads}</p>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <TrendingUp className="w-3.5 h-3.5" />
            <span className="text-xs">Conversão</span>
          </div>
          <p className="text-lg font-bold text-foreground">{seller.conversion}%</p>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Trophy className="w-3.5 h-3.5" />
            <span className="text-xs">Vendas</span>
          </div>
          <p className="text-lg font-bold text-success">{seller.sales}</p>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <DollarSign className="w-3.5 h-3.5" />
            <span className="text-xs">Receita</span>
          </div>
          <p className="text-lg font-bold text-foreground">
            R$ {(seller.revenue / 1000).toFixed(1)}k
          </p>
        </div>

        <div className="col-span-2 pt-2 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              <span className="text-xs">Tempo de resposta</span>
            </div>
            <span className={cn(
              'text-sm font-medium',
              seller.responseTime < 15 ? 'text-success' : seller.responseTime < 20 ? 'text-warning' : 'text-destructive'
            )}>
              {seller.responseTime} min
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PerformanceCards() {
  const gridClass = cn(
    'grid gap-4',
    sellers.length === 1 && 'grid-cols-1',
    sellers.length === 2 && 'grid-cols-2',
    sellers.length === 3 && 'grid-cols-3',
    sellers.length >= 4 && 'grid-cols-2 lg:grid-cols-4'
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Performance por Vendedor</h3>
          <p className="text-sm text-muted-foreground">Ranking do período selecionado</p>
        </div>
      </div>

      <div className={gridClass}>
        {sellers.map((seller) => (
          <PerformanceCard key={seller.id} seller={seller} />
        ))}
      </div>
    </div>
  );
}
