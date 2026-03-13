import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Play,
  Pause,
  Save,
  MoreVertical,
  Copy,
  Trash2,
  FileDown,
  Settings,
  ChevronLeft,
  Edit2,
  Check,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface WorkflowHeaderProps {
  name: string;
  isActive: boolean;
  onNameChange: (name: string) => void;
  onToggleActive: () => void;
  onSave: () => void;
  onBack: () => void;
}

export function WorkflowHeader({
  name,
  isActive,
  onNameChange,
  onToggleActive,
  onSave,
  onBack,
}: WorkflowHeaderProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(name);

  const handleSaveName = () => {
    onNameChange(editName);
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditName(name);
    setIsEditing(false);
  };

  return (
    <div className="h-16 border-b border-border bg-card flex items-center justify-between px-4">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ChevronLeft className="w-5 h-5" />
        </Button>

        {isEditing ? (
          <div className="flex items-center gap-2">
            <Input
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="h-9 w-64"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSaveName();
                if (e.key === 'Escape') handleCancelEdit();
              }}
            />
            <Button size="icon" variant="ghost" onClick={handleSaveName}>
              <Check className="w-4 h-4 text-emerald-500" />
            </Button>
            <Button size="icon" variant="ghost" onClick={handleCancelEdit}>
              <X className="w-4 h-4 text-muted-foreground" />
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <h1 className="text-lg font-semibold text-foreground">{name}</h1>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setIsEditing(true)}>
              <Edit2 className="w-4 h-4" />
            </Button>
            <Badge variant={isActive ? 'default' : 'secondary'} className={cn(
              isActive && 'bg-emerald-500 hover:bg-emerald-600'
            )}>
              {isActive ? 'Ativo' : 'Inativo'}
            </Badge>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant={isActive ? 'outline' : 'default'}
          size="sm"
          onClick={onToggleActive}
          className={cn(
            !isActive && 'bg-emerald-500 hover:bg-emerald-600'
          )}
        >
          {isActive ? (
            <>
              <Pause className="w-4 h-4 mr-2" />
              Pausar
            </>
          ) : (
            <>
              <Play className="w-4 h-4 mr-2" />
              Ativar
            </>
          )}
        </Button>

        <Button variant="outline" size="sm" onClick={onSave}>
          <Save className="w-4 h-4 mr-2" />
          Salvar
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Copy className="w-4 h-4 mr-2" />
              Duplicar fluxo
            </DropdownMenuItem>
            <DropdownMenuItem>
              <FileDown className="w-4 h-4 mr-2" />
              Exportar
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="w-4 h-4 mr-2" />
              Configurações
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive">
              <Trash2 className="w-4 h-4 mr-2" />
              Excluir fluxo
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
