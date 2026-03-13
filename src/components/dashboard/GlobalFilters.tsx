import { useState } from 'react';
import { Calendar, Users, Tag, LayoutGrid, TrendingUp, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const periodOptions = [
  { label: 'Hoje', value: 'today' },
  { label: '7 dias', value: '7days' },
  { label: '30 dias', value: '30days' },
  { label: '90 dias', value: '90days' },
  { label: 'Personalizado', value: 'custom' },
];

const teamMembers = [
  { id: '1', name: 'Carlos Silva' },
  { id: '2', name: 'Ana Paula' },
  { id: '3', name: 'Roberto Lima' },
  { id: '4', name: 'Mariana Costa' },
];

const tags = [
  { id: '1', name: 'Qualificado', color: 'bg-success' },
  { id: '2', name: 'Interessado', color: 'bg-accent' },
  { id: '3', name: 'Proposta', color: 'bg-primary' },
  { id: '4', name: 'Negociação', color: 'bg-warning' },
];

interface GlobalFiltersProps {
  view: 'timeline' | 'funnel';
  onViewChange: (view: 'timeline' | 'funnel') => void;
}

export function GlobalFilters({ view, onViewChange }: GlobalFiltersProps) {
  const [selectedPeriod, setSelectedPeriod] = useState('30days');
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const currentPeriod = periodOptions.find(p => p.value === selectedPeriod);

  return (
    <div className="flex items-center justify-between gap-4 flex-wrap">
      <div className="flex items-center gap-3 flex-wrap">
        {/* Period Filter */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="filter-chip flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{currentPeriod?.label}</span>
              <ChevronDown className="w-3 h-3" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-40">
            {periodOptions.map((option) => (
              <DropdownMenuItem
                key={option.value}
                onClick={() => setSelectedPeriod(option.value)}
                className={cn(selectedPeriod === option.value && 'bg-primary/10 text-primary')}
              >
                {option.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Team Filter */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className={cn('filter-chip flex items-center gap-2', selectedMembers.length > 0 && 'active')}>
              <Users className="w-4 h-4" />
              <span>{selectedMembers.length > 0 ? `${selectedMembers.length} selecionados` : 'Equipe'}</span>
              <ChevronDown className="w-3 h-3" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-48">
            {teamMembers.map((member) => (
              <DropdownMenuItem
                key={member.id}
                onClick={() => {
                  setSelectedMembers(prev =>
                    prev.includes(member.id)
                      ? prev.filter(id => id !== member.id)
                      : [...prev, member.id]
                  );
                }}
                className={cn(selectedMembers.includes(member.id) && 'bg-primary/10 text-primary')}
              >
                <div className="flex items-center gap-2">
                  <div className={cn(
                    'w-4 h-4 rounded border-2',
                    selectedMembers.includes(member.id) ? 'bg-primary border-primary' : 'border-border'
                  )} />
                  {member.name}
                </div>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Tags Filter */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className={cn('filter-chip flex items-center gap-2', selectedTags.length > 0 && 'active')}>
              <Tag className="w-4 h-4" />
              <span>{selectedTags.length > 0 ? `${selectedTags.length} tags` : 'Tags'}</span>
              <ChevronDown className="w-3 h-3" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-48">
            {tags.map((tag) => (
              <DropdownMenuItem
                key={tag.id}
                onClick={() => {
                  setSelectedTags(prev =>
                    prev.includes(tag.id)
                      ? prev.filter(id => id !== tag.id)
                      : [...prev, tag.id]
                  );
                }}
                className={cn(selectedTags.includes(tag.id) && 'bg-primary/10 text-primary')}
              >
                <div className="flex items-center gap-2">
                  <div className={cn('w-2 h-2 rounded-full', tag.color)} />
                  {tag.name}
                </div>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* View Toggle */}
      <div className="flex items-center bg-neutral-100 rounded-lg p-1 border border-neutral-300">
        <button
          onClick={() => onViewChange('timeline')}
          className={cn(
            'flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all',
            view === 'timeline' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <TrendingUp className="w-4 h-4" />
          Linha do Tempo
        </button>
        <button
          onClick={() => onViewChange('funnel')}
          className={cn(
            'flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all',
            view === 'funnel' ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <LayoutGrid className="w-4 h-4" />
          Funil
        </button>
      </div>
    </div>
  );
}
