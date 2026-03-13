import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { WorkflowNodeData, NodeType } from './WorkflowNode';
import { funnelStages, availableTags } from '@/data/mockData';

interface NodeConfigDialogProps {
  node: WorkflowNodeData | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (node: WorkflowNodeData) => void;
}

export function NodeConfigDialog({ node, open, onOpenChange, onSave }: NodeConfigDialogProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [config, setConfig] = useState<Record<string, unknown>>({});

  useEffect(() => {
    if (node) {
      setTitle(node.title);
      setDescription(node.description || '');
      setConfig(node.config || {});
    }
  }, [node]);

  const handleSave = () => {
    if (!node) return;
    onSave({
      ...node,
      title,
      description,
      config,
    });
    onOpenChange(false);
  };

  const renderConfigFields = () => {
    if (!node) return null;

    switch (node.type) {
      case 'trigger':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Quando disparar</Label>
              <Select
                value={config.triggerType as string || ''}
                onValueChange={(v) => setConfig({ ...config, triggerType: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o gatilho" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new_contact">Novo contato criado</SelectItem>
                  <SelectItem value="stage_change">Mudança de etapa</SelectItem>
                  <SelectItem value="tag_added">Tag adicionada</SelectItem>
                  <SelectItem value="form_submit">Formulário enviado</SelectItem>
                  <SelectItem value="inactivity">Inatividade</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'email':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Assunto do E-mail</Label>
              <Input
                value={config.subject as string || ''}
                onChange={(e) => setConfig({ ...config, subject: e.target.value })}
                placeholder="Ex: Olá {{nome}}, temos novidades!"
              />
            </div>
            <div className="space-y-2">
              <Label>Corpo do E-mail</Label>
              <Textarea
                value={config.body as string || ''}
                onChange={(e) => setConfig({ ...config, body: e.target.value })}
                placeholder="Escreva sua mensagem..."
                rows={4}
              />
            </div>
          </div>
        );

      case 'whatsapp':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Mensagem</Label>
              <Textarea
                value={config.message as string || ''}
                onChange={(e) => setConfig({ ...config, message: e.target.value })}
                placeholder="Ex: Olá {{nome}}, como posso ajudar?"
                rows={4}
              />
            </div>
            <div className="space-y-2">
              <Label>Template</Label>
              <Select
                value={config.template as string || ''}
                onValueChange={(v) => setConfig({ ...config, template: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione um template" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="welcome">Boas-vindas</SelectItem>
                  <SelectItem value="followup">Follow-up</SelectItem>
                  <SelectItem value="reminder">Lembrete</SelectItem>
                  <SelectItem value="custom">Personalizado</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'delay':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Tempo</Label>
                <Input
                  type="number"
                  value={config.amount as number || 1}
                  onChange={(e) => setConfig({ ...config, amount: parseInt(e.target.value) })}
                  min={1}
                />
              </div>
              <div className="space-y-2">
                <Label>Unidade</Label>
                <Select
                  value={config.unit as string || 'hours'}
                  onValueChange={(v) => setConfig({ ...config, unit: v })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="minutes">Minutos</SelectItem>
                    <SelectItem value="hours">Horas</SelectItem>
                    <SelectItem value="days">Dias</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 'condition':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Campo</Label>
              <Select
                value={config.field as string || ''}
                onValueChange={(v) => setConfig({ ...config, field: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o campo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="stage">Etapa do Funil</SelectItem>
                  <SelectItem value="tag">Tag</SelectItem>
                  <SelectItem value="source">Origem</SelectItem>
                  <SelectItem value="value">Valor</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Operador</Label>
              <Select
                value={config.operator as string || ''}
                onValueChange={(v) => setConfig({ ...config, operator: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="equals">É igual a</SelectItem>
                  <SelectItem value="not_equals">É diferente de</SelectItem>
                  <SelectItem value="contains">Contém</SelectItem>
                  <SelectItem value="greater">Maior que</SelectItem>
                  <SelectItem value="less">Menor que</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Valor</Label>
              <Input
                value={config.value as string || ''}
                onChange={(e) => setConfig({ ...config, value: e.target.value })}
                placeholder="Digite o valor"
              />
            </div>
          </div>
        );

      case 'add_tag':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Tag</Label>
              <Select
                value={config.tagId as string || ''}
                onValueChange={(v) => setConfig({ ...config, tagId: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione a tag" />
                </SelectTrigger>
                <SelectContent>
                  {availableTags.map(tag => (
                    <SelectItem key={tag.id} value={tag.id}>{tag.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'move_stage':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Mover para etapa</Label>
              <Select
                value={config.stageId as string || ''}
                onValueChange={(v) => setConfig({ ...config, stageId: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione a etapa" />
                </SelectTrigger>
                <SelectContent>
                  {funnelStages.map(stage => (
                    <SelectItem key={stage.id} value={stage.id}>{stage.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'notification':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Título</Label>
              <Input
                value={config.notificationTitle as string || ''}
                onChange={(e) => setConfig({ ...config, notificationTitle: e.target.value })}
                placeholder="Ex: Novo lead qualificado!"
              />
            </div>
            <div className="space-y-2">
              <Label>Mensagem</Label>
              <Textarea
                value={config.notificationMessage as string || ''}
                onChange={(e) => setConfig({ ...config, notificationMessage: e.target.value })}
                placeholder="Detalhes da notificação..."
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label>Enviar para</Label>
              <Select
                value={config.notifyTo as string || ''}
                onValueChange={(v) => setConfig({ ...config, notifyTo: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="owner">Responsável pelo contato</SelectItem>
                  <SelectItem value="all">Toda a equipe</SelectItem>
                  <SelectItem value="admins">Administradores</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Configurar {node?.title}</DialogTitle>
          <DialogDescription>
            Configure as propriedades deste componente do fluxo.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Nome do passo</Label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Nome do componente"
            />
          </div>

          <div className="space-y-2">
            <Label>Descrição (opcional)</Label>
            <Input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Breve descrição"
            />
          </div>

          <div className="border-t border-border pt-4">
            {renderConfigFields()}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button onClick={handleSave}>Salvar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
