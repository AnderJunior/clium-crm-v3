import { MainLayout } from '@/components/layout/MainLayout';
import { useState } from 'react';
import { activities, contacts, sellers, Activity } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { 
  Calendar, Phone, Mail, Users, FileText, DollarSign, 
  Check, Circle, Plus, Filter, ChevronDown, Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const activityIcons: Record<Activity['type'], React.ElementType> = {
  call: Phone,
  email: Mail,
  meeting: Users,
  note: FileText,
  task: Circle,
  deal: DollarSign,
};

const activityColors: Record<Activity['type'], string> = {
  call: 'bg-accent/10 text-accent border-accent/20',
  email: 'bg-primary/10 text-primary border-primary/20',
  meeting: 'bg-success/10 text-success border-success/20',
  note: 'bg-muted text-muted-foreground border-border',
  task: 'bg-warning/10 text-warning border-warning/20',
  deal: 'bg-success/10 text-success border-success/20',
};

function getContactName(contactId: string) {
  return contacts.find(c => c.id === contactId)?.name || 'Contato desconhecido';
}

function getSellerName(sellerId: string) {
  return sellers.find(s => s.id === sellerId)?.name || 'Não atribuído';
}

function formatActivityDate(date: Date) {
  const now = new Date();
  const diff = date.getTime() - now.getTime();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  
  if (days < 0) {
    return { label: `${Math.abs(days)} dias atrás`, past: true };
  } else if (days === 0) {
    return { label: 'Hoje', past: false };
  } else if (days === 1) {
    return { label: 'Amanhã', past: false };
  } else if (days <= 7) {
    return { label: `Em ${days} dias`, past: false };
  }
  return { label: date.toLocaleDateString('pt-BR'), past: false };
}

interface ActivityCardProps {
  activity: Activity;
  onToggleComplete: (id: string) => void;
}

function ActivityCard({ activity, onToggleComplete }: ActivityCardProps) {
  const Icon = activityIcons[activity.type];
  const colorClass = activityColors[activity.type];
  const dateInfo = formatActivityDate(activity.date);

  return (
    <div className={cn(
      'flex items-start gap-4 p-4 rounded-xl border bg-card transition-all',
      activity.completed && 'opacity-60'
    )}>
      <button
        onClick={() => onToggleComplete(activity.id)}
        className={cn(
          'w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all',
          activity.completed 
            ? 'bg-success border-success text-success-foreground' 
            : 'border-border hover:border-primary'
        )}
      >
        {activity.completed && <Check className="w-3.5 h-3.5" />}
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className={cn(
              'font-medium text-foreground',
              activity.completed && 'line-through text-muted-foreground'
            )}>
              {activity.title}
            </h4>
            <p className="text-sm text-muted-foreground mt-0.5">{activity.description}</p>
          </div>
          <div className={cn(
            'flex items-center gap-1.5 px-2.5 py-1 rounded-full border flex-shrink-0',
            colorClass
          )}>
            <Icon className="w-3.5 h-3.5" />
            <span className="text-xs font-medium capitalize">{activity.type}</span>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-3 text-sm">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Calendar className="w-3.5 h-3.5" />
            <span className={cn(dateInfo.past && !activity.completed && 'text-destructive font-medium')}>
              {dateInfo.label}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Clock className="w-3.5 h-3.5" />
            <span>{activity.date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
          <span className="text-muted-foreground">•</span>
          <span className="text-primary font-medium">{getContactName(activity.contactId)}</span>
          <span className="text-muted-foreground">•</span>
          <span className="text-muted-foreground">{getSellerName(activity.assignedTo)}</span>
        </div>
      </div>
    </div>
  );
}

export default function ActivitiesPage() {
  const [activitiesData, setActivitiesData] = useState<Activity[]>(activities);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [typeFilter, setTypeFilter] = useState<Activity['type'] | 'all'>('all');

  const handleToggleComplete = (id: string) => {
    setActivitiesData(prev => prev.map(a => 
      a.id === id ? { ...a, completed: !a.completed } : a
    ));
  };

  const filteredActivities = activitiesData.filter(activity => {
    const matchesStatus = 
      filter === 'all' || 
      (filter === 'pending' && !activity.completed) ||
      (filter === 'completed' && activity.completed);
    const matchesType = typeFilter === 'all' || activity.type === typeFilter;
    return matchesStatus && matchesType;
  }).sort((a, b) => a.date.getTime() - b.date.getTime());

  const pendingCount = activitiesData.filter(a => !a.completed).length;
  const todayCount = activitiesData.filter(a => {
    const today = new Date();
    return a.date.toDateString() === today.toDateString() && !a.completed;
  }).length;

  return (
    <MainLayout>
      <div className="p-6 lg:p-8 max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Atividades</h1>
            <p className="text-muted-foreground mt-1">
              {pendingCount} pendentes • {todayCount} para hoje
            </p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Nova Atividade
          </Button>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex items-center bg-secondary rounded-lg p-1">
            <button
              onClick={() => setFilter('all')}
              className={cn(
                'px-3 py-1.5 rounded-md text-sm font-medium transition-all',
                filter === 'all' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'
              )}
            >
              Todas
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={cn(
                'px-3 py-1.5 rounded-md text-sm font-medium transition-all',
                filter === 'pending' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'
              )}
            >
              Pendentes
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={cn(
                'px-3 py-1.5 rounded-md text-sm font-medium transition-all',
                filter === 'completed' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'
              )}
            >
              Concluídas
            </button>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                {typeFilter === 'all' ? 'Todos tipos' : typeFilter}
                <ChevronDown className="w-4 h-4 ml-2" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setTypeFilter('all')}>Todos tipos</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTypeFilter('call')}>Ligações</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTypeFilter('email')}>Emails</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTypeFilter('meeting')}>Reuniões</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTypeFilter('task')}>Tarefas</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTypeFilter('deal')}>Negócios</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Activities List */}
        <div className="space-y-3">
          {filteredActivities.map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              onToggleComplete={handleToggleComplete}
            />
          ))}
          {filteredActivities.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <Calendar className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p>Nenhuma atividade encontrada</p>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
