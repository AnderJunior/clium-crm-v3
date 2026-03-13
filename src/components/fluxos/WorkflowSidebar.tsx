import { 
  Zap, 
  Mail, 
  MessageSquare, 
  Clock, 
  GitBranch, 
  Tag, 
  UserPlus, 
  Bell,
  Search
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { NodeType } from './WorkflowNode';

interface NodeTemplate {
  type: NodeType;
  title: string;
  description: string;
  icon: React.ElementType;
  category: 'trigger' | 'action' | 'logic';
}

const nodeTemplates: NodeTemplate[] = [
  // Triggers
  {
    type: 'trigger',
    title: 'Gatilho',
    description: 'Inicia o fluxo quando algo acontece',
    icon: Zap,
    category: 'trigger',
  },
  // Actions
  {
    type: 'email',
    title: 'Enviar E-mail',
    description: 'Envia um e-mail automatizado',
    icon: Mail,
    category: 'action',
  },
  {
    type: 'whatsapp',
    title: 'Enviar WhatsApp',
    description: 'Envia mensagem via WhatsApp',
    icon: MessageSquare,
    category: 'action',
  },
  {
    type: 'notification',
    title: 'Notificação',
    description: 'Envia notificação para equipe',
    icon: Bell,
    category: 'action',
  },
  {
    type: 'add_tag',
    title: 'Adicionar Tag',
    description: 'Adiciona tag ao contato',
    icon: Tag,
    category: 'action',
  },
  {
    type: 'move_stage',
    title: 'Mover Etapa',
    description: 'Move contato no funil',
    icon: UserPlus,
    category: 'action',
  },
  // Logic
  {
    type: 'delay',
    title: 'Aguardar',
    description: 'Espera um tempo antes de continuar',
    icon: Clock,
    category: 'logic',
  },
  {
    type: 'condition',
    title: 'Condição',
    description: 'Divide o fluxo baseado em regras',
    icon: GitBranch,
    category: 'logic',
  },
];

const categoryLabels = {
  trigger: 'Gatilhos',
  action: 'Ações',
  logic: 'Lógica',
};

const categoryColors = {
  trigger: 'text-amber-500',
  action: 'text-blue-500',
  logic: 'text-purple-500',
};

interface WorkflowSidebarProps {
  onDragStart: (e: React.DragEvent, template: NodeTemplate) => void;
}

export function WorkflowSidebar({ onDragStart }: WorkflowSidebarProps) {
  const [search, setSearch] = useState('');

  const filteredTemplates = nodeTemplates.filter(
    t => t.title.toLowerCase().includes(search.toLowerCase()) ||
         t.description.toLowerCase().includes(search.toLowerCase())
  );

  const groupedTemplates = filteredTemplates.reduce((acc, template) => {
    if (!acc[template.category]) {
      acc[template.category] = [];
    }
    acc[template.category].push(template);
    return acc;
  }, {} as Record<string, NodeTemplate[]>);

  return (
    <div className="w-72 bg-card border-r border-border h-full flex flex-col">
      <div className="p-4 border-b border-border">
        <h2 className="font-semibold text-foreground mb-3">Componentes</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Buscar componentes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {(['trigger', 'action', 'logic'] as const).map(category => (
          groupedTemplates[category]?.length > 0 && (
            <div key={category}>
              <h3 className={cn('text-xs font-semibold uppercase tracking-wider mb-3', categoryColors[category])}>
                {categoryLabels[category]}
              </h3>
              <div className="space-y-2">
                {groupedTemplates[category].map((template) => (
                  <div
                    key={template.type}
                    draggable
                    onDragStart={(e) => onDragStart(e, template)}
                    className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg cursor-grab active:cursor-grabbing hover:bg-muted transition-colors border border-transparent hover:border-border"
                  >
                    <div className="p-2 bg-background rounded-lg">
                      <template.icon className="w-4 h-4 text-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-foreground">{template.title}</p>
                      <p className="text-xs text-muted-foreground truncate">{template.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        ))}
      </div>
    </div>
  );
}

export type { NodeTemplate };
