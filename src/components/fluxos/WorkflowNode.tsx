import { cn } from '@/lib/utils';
import { 
  Zap, 
  Mail, 
  MessageSquare, 
  Clock, 
  GitBranch, 
  UserPlus, 
  Tag, 
  Bell,
  MoreVertical,
  GripVertical,
  Trash2,
  Edit2
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

export type NodeType = 
  | 'trigger' 
  | 'email' 
  | 'whatsapp' 
  | 'delay' 
  | 'condition' 
  | 'add_tag' 
  | 'move_stage' 
  | 'notification';

export interface WorkflowNodeData {
  id: string;
  type: NodeType;
  title: string;
  description?: string;
  config?: Record<string, unknown>;
  position: { x: number; y: number };
}

interface WorkflowNodeProps {
  node: WorkflowNodeData;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (node: WorkflowNodeData) => void;
  onDragStart: (e: React.DragEvent, node: WorkflowNodeData) => void;
}

const nodeIcons: Record<NodeType, React.ElementType> = {
  trigger: Zap,
  email: Mail,
  whatsapp: MessageSquare,
  delay: Clock,
  condition: GitBranch,
  add_tag: Tag,
  move_stage: UserPlus,
  notification: Bell,
};

const nodeColors: Record<NodeType, { bg: string; border: string; icon: string }> = {
  trigger: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', icon: 'text-amber-500' },
  email: { bg: 'bg-blue-500/10', border: 'border-blue-500/30', icon: 'text-blue-500' },
  whatsapp: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', icon: 'text-emerald-500' },
  delay: { bg: 'bg-purple-500/10', border: 'border-purple-500/30', icon: 'text-purple-500' },
  condition: { bg: 'bg-orange-500/10', border: 'border-orange-500/30', icon: 'text-orange-500' },
  add_tag: { bg: 'bg-pink-500/10', border: 'border-pink-500/30', icon: 'text-pink-500' },
  move_stage: { bg: 'bg-cyan-500/10', border: 'border-cyan-500/30', icon: 'text-cyan-500' },
  notification: { bg: 'bg-red-500/10', border: 'border-red-500/30', icon: 'text-red-500' },
};

export function WorkflowNode({ 
  node, 
  isSelected, 
  onSelect, 
  onDelete, 
  onEdit,
  onDragStart 
}: WorkflowNodeProps) {
  const Icon = nodeIcons[node.type];
  const colors = nodeColors[node.type];

  return (
    <div
      className={cn(
        'absolute w-64 bg-card border-2 rounded-xl shadow-lg cursor-pointer transition-all duration-200 group',
        colors.border,
        isSelected && 'ring-2 ring-primary ring-offset-2 ring-offset-background'
      )}
      style={{ left: node.position.x, top: node.position.y }}
      onClick={() => onSelect(node.id)}
      draggable
      onDragStart={(e) => onDragStart(e, node)}
    >
      {/* Connection points */}
      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-muted border-2 border-border rounded-full hover:bg-primary hover:border-primary transition-colors" />
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-muted border-2 border-border rounded-full hover:bg-primary hover:border-primary transition-colors" />

      {/* Header */}
      <div className={cn('flex items-center gap-3 p-3 rounded-t-lg', colors.bg)}>
        <div className="cursor-grab active:cursor-grabbing">
          <GripVertical className="w-4 h-4 text-muted-foreground" />
        </div>
        <div className={cn('p-2 rounded-lg', colors.bg)}>
          <Icon className={cn('w-5 h-5', colors.icon)} />
        </div>
        <span className="font-medium text-foreground flex-1 truncate">{node.title}</span>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={(e) => e.stopPropagation()}
            >
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit(node)}>
              <Edit2 className="w-4 h-4 mr-2" />
              Editar
            </DropdownMenuItem>
            <DropdownMenuItem 
              className="text-destructive"
              onClick={() => onDelete(node.id)}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Excluir
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Body */}
      {node.description && (
        <div className="p-3 border-t border-border">
          <p className="text-sm text-muted-foreground">{node.description}</p>
        </div>
      )}
    </div>
  );
}
