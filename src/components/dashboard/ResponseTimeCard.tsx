import { Clock, User, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface TeamMember {
  id: string;
  name: string;
  avatar: string;
  responseTime: number; // em minutos
}

const teamData: TeamMember[] = [
  { id: '1', name: 'Carlos Silva', avatar: 'CS', responseTime: 8 },
  { id: '2', name: 'Ana Paula', avatar: 'AP', responseTime: 12 },
  { id: '3', name: 'Roberto Lima', avatar: 'RL', responseTime: 25 },
  { id: '4', name: 'Mariana Costa', avatar: 'MC', responseTime: 15 },
];

const averageTime = 15; // minutos

function getStatusColor(time: number, average: number) {
  if (time < average * 0.8) return { bg: 'bg-success/10', text: 'text-success', dot: 'bg-success' };
  if (time <= average * 1.2) return { bg: 'bg-warning/10', text: 'text-warning', dot: 'bg-warning' };
  return { bg: 'bg-destructive/10', text: 'text-destructive', dot: 'bg-destructive' };
}

function formatTime(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
}

export function ResponseTimeCard() {
  const [viewMode, setViewMode] = useState<'overview' | 'team'>('overview');
  const status = getStatusColor(averageTime, 15);

  return (
    <div className="kpi-card animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/10">
            <Clock className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-sm font-medium text-foreground">Tempo de Atendimento</h3>
            <p className="text-xs text-muted-foreground">IA → Humano</p>
          </div>
        </div>
        <div className="flex items-center bg-neutral-100 rounded-lg p-0.5 border border-neutral-300">
          <button
            onClick={() => setViewMode('overview')}
            className={cn(
              'px-2.5 py-1 text-xs font-medium rounded-md transition-all',
              viewMode === 'overview' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'
            )}
          >
            Geral
          </button>
          <button
            onClick={() => setViewMode('team')}
            className={cn(
              'px-2.5 py-1 text-xs font-medium rounded-md transition-all',
              viewMode === 'team' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'
            )}
          >
            Equipe
          </button>
        </div>
      </div>

      {viewMode === 'overview' ? (
        <div className="space-y-3">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-foreground">{formatTime(averageTime)}</span>
            <span className={cn('text-sm font-medium', status.text)}>tempo médio</span>
          </div>
          <div className="flex items-center gap-2">
            <div className={cn('w-2 h-2 rounded-full animate-pulse', status.dot)} />
            <span className="text-sm text-muted-foreground">
              {averageTime < 15 ? 'Excelente resposta' : averageTime <= 20 ? 'Dentro da média' : 'Precisa melhorar'}
            </span>
          </div>
        </div>
      ) : (
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {teamData.map((member) => {
            const memberStatus = getStatusColor(member.responseTime, averageTime);
            return (
              <div
                key={member.id}
                className="flex items-center justify-between p-2 rounded-lg hover:bg-neutral-100 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-xs font-medium text-primary">{member.avatar}</span>
                  </div>
                  <span className="text-sm text-foreground">{member.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={cn('px-2 py-0.5 rounded-full text-xs font-medium', memberStatus.bg, memberStatus.text)}>
                    {formatTime(member.responseTime)}
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
