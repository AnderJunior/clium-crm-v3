import { MainLayout } from '@/components/layout/MainLayout';
import { useState, DragEvent } from 'react';
import { contacts as initialContacts, sellers } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { MoreHorizontal, Plus, DollarSign, User, GripVertical, Pencil, Trash2, Check, X, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

// Types
interface FunnelStage {
  id: string;
  name: string;
  color: string;
}

interface FunnelContact {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  avatar: string;
  tags: string[];
  stageId: string;
  value?: number;
  assignedTo: string;
  createdAt: Date;
  lastActivity: Date;
  source: string;
}

// Initial stages - matching dashboard chart colors
const defaultStages: FunnelStage[] = [
  { id: 'lead', name: 'Lead', color: 'gray' },
  { id: 'interested', name: 'Interessado', color: 'orange' },
  { id: 'qualified', name: 'Qualificado', color: 'green' },
  { id: 'proposal', name: 'Proposta', color: 'blue' },
  { id: 'negotiation', name: 'Negociação', color: 'yellow' },
  { id: 'won', name: 'Ganho', color: 'success' },
];

// Color mappings using design system tokens
const colorMappings: Record<string, { dot: string; headerBg: string; bodyBg: string }> = {
  gray: { dot: 'bg-chart-gray', headerBg: 'bg-chart-gray/10', bodyBg: 'bg-chart-gray/5' },
  orange: { dot: 'bg-chart-orange', headerBg: 'bg-chart-orange/10', bodyBg: 'bg-chart-orange/5' },
  green: { dot: 'bg-chart-green', headerBg: 'bg-chart-green/10', bodyBg: 'bg-chart-green/5' },
  blue: { dot: 'bg-chart-blue', headerBg: 'bg-chart-blue/10', bodyBg: 'bg-chart-blue/5' },
  yellow: { dot: 'bg-chart-yellow', headerBg: 'bg-chart-yellow/10', bodyBg: 'bg-chart-yellow/5' },
  success: { dot: 'bg-success', headerBg: 'bg-success/10', bodyBg: 'bg-success/5' },
  // Legacy colors for backwards compatibility
  slate: { dot: 'bg-chart-gray', headerBg: 'bg-chart-gray/10', bodyBg: 'bg-chart-gray/5' },
  indigo: { dot: 'bg-chart-blue', headerBg: 'bg-chart-blue/10', bodyBg: 'bg-chart-blue/5' },
  purple: { dot: 'bg-primary', headerBg: 'bg-primary/10', bodyBg: 'bg-primary/5' },
  pink: { dot: 'bg-destructive', headerBg: 'bg-destructive/10', bodyBg: 'bg-destructive/5' },
  red: { dot: 'bg-destructive', headerBg: 'bg-destructive/10', bodyBg: 'bg-destructive/5' },
  emerald: { dot: 'bg-success', headerBg: 'bg-success/10', bodyBg: 'bg-success/5' },
  teal: { dot: 'bg-chart-green', headerBg: 'bg-chart-green/10', bodyBg: 'bg-chart-green/5' },
};

const getColorClasses = (color: string) => {
  return colorMappings[color] || colorMappings['blue'];
};

// Convert initial contacts to FunnelContact format
const convertContacts = (contacts: typeof initialContacts): FunnelContact[] => {
  return contacts
    .filter(c => c.stage !== 'lost')
    .map(c => ({
      ...c,
      stageId: c.stage,
    }));
};

interface FunnelCardProps {
  contact: FunnelContact;
  stages: FunnelStage[];
  onDelete: (contactId: string) => void;
  onEdit: (contact: FunnelContact) => void;
  onDragStart: (e: DragEvent, contactId: string) => void;
}

function FunnelCard({ contact, stages, onDelete, onEdit, onDragStart }: FunnelCardProps) {
  const seller = sellers.find(s => s.id === contact.assignedTo);

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, contact.id)}
      className="bg-card rounded-lg border border-border p-4 shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing group"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <GripVertical className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity cursor-grab" />
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-semibold text-primary">{contact.avatar}</span>
          </div>
          <div>
            <h4 className="font-medium text-foreground text-sm">{contact.name}</h4>
            {contact.company && (
              <p className="text-xs text-muted-foreground">{contact.company}</p>
            )}
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity">
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit(contact)}>
              <Pencil className="w-3.5 h-3.5 mr-2" />
              Editar
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => onDelete(contact.id)} className="text-destructive">
              <Trash2 className="w-3.5 h-3.5 mr-2" />
              Excluir
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {contact.value && (
        <div className="flex items-center gap-1 text-success mb-2">
          <DollarSign className="w-3.5 h-3.5" />
          <span className="font-semibold text-sm">R$ {contact.value.toLocaleString('pt-BR')}</span>
        </div>
      )}

      <div className="flex flex-wrap gap-1 mb-3">
        {contact.tags.slice(0, 2).map((tag) => (
          <span key={tag} className="px-2 py-0.5 bg-secondary text-secondary-foreground rounded text-[10px]">
            {tag}
          </span>
        ))}
        {contact.tags.length > 2 && (
          <span className="px-2 py-0.5 bg-muted text-muted-foreground rounded text-[10px]">
            +{contact.tags.length - 2}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-border">
        <div className="flex items-center gap-1 text-muted-foreground">
          <User className="w-3 h-3" />
          <span className="text-[10px]">{seller?.name || 'Não atribuído'}</span>
        </div>
      </div>
    </div>
  );
}

interface NewLeadForm {
  name: string;
  email: string;
  phone: string;
  company: string;
  value: string;
  tags: string;
  stageId: string;
  assignedTo: string;
  source: string;
}

const emptyForm: NewLeadForm = {
  name: '',
  email: '',
  phone: '',
  company: '',
  value: '',
  tags: '',
  stageId: 'lead',
  assignedTo: '1',
  source: 'Manual',
};

export default function FunnelPage() {
  const [stages, setStages] = useState<FunnelStage[]>(defaultStages);
  const [contactsData, setContactsData] = useState<FunnelContact[]>(convertContacts(initialContacts));
  const [isNewLeadOpen, setIsNewLeadOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isNewStageOpen, setIsNewStageOpen] = useState(false);
  const [formData, setFormData] = useState<NewLeadForm>(emptyForm);
  const [editingContact, setEditingContact] = useState<FunnelContact | null>(null);
  const [editingStageId, setEditingStageId] = useState<string | null>(null);
  const [editingStageName, setEditingStageName] = useState('');
  const [newStageName, setNewStageName] = useState('');
  const [newStageColor, setNewStageColor] = useState('blue');
  const [draggedCardId, setDraggedCardId] = useState<string | null>(null);
  const [dragOverStageId, setDragOverStageId] = useState<string | null>(null);

  // Drag and Drop handlers
  const handleDragStart = (e: DragEvent, contactId: string) => {
    setDraggedCardId(contactId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: DragEvent, stageId: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverStageId(stageId);
  };

  const handleDragLeave = () => {
    setDragOverStageId(null);
  };

  const handleDrop = (e: DragEvent, stageId: string) => {
    e.preventDefault();
    if (draggedCardId) {
      setContactsData(prev => prev.map(c => 
        c.id === draggedCardId ? { ...c, stageId } : c
      ));
      const contact = contactsData.find(c => c.id === draggedCardId);
      const stage = stages.find(s => s.id === stageId);
      if (contact && stage) {
        toast.success(`${contact.name} movido para ${stage.name}`);
      }
    }
    setDraggedCardId(null);
    setDragOverStageId(null);
  };

  const handleDragEnd = () => {
    setDraggedCardId(null);
    setDragOverStageId(null);
  };

  // Stage management
  const handleEditStageName = (stageId: string) => {
    const stage = stages.find(s => s.id === stageId);
    if (stage) {
      setEditingStageId(stageId);
      setEditingStageName(stage.name);
    }
  };

  const handleSaveStageName = () => {
    if (!editingStageName.trim()) {
      toast.error('Nome da etapa não pode ser vazio');
      return;
    }
    setStages(prev => prev.map(s => 
      s.id === editingStageId ? { ...s, name: editingStageName } : s
    ));
    setEditingStageId(null);
    setEditingStageName('');
    toast.success('Nome da etapa atualizado!');
  };

  const handleCancelEditStage = () => {
    setEditingStageId(null);
    setEditingStageName('');
  };

  const handleAddStage = () => {
    if (!newStageName.trim()) {
      toast.error('Digite um nome para a etapa');
      return;
    }
    const newStage: FunnelStage = {
      id: `stage-${Date.now()}`,
      name: newStageName,
      color: newStageColor,
    };
    setStages(prev => [...prev, newStage]);
    setIsNewStageOpen(false);
    setNewStageName('');
    setNewStageColor('blue');
    toast.success('Nova etapa adicionada!');
  };

  const handleDeleteStage = (stageId: string) => {
    const contactsInStage = contactsData.filter(c => c.stageId === stageId);
    if (contactsInStage.length > 0) {
      toast.error('Não é possível excluir uma etapa com leads');
      return;
    }
    setStages(prev => prev.filter(s => s.id !== stageId));
    toast.success('Etapa removida!');
  };

  // Contact management
  const handleDelete = (contactId: string) => {
    setContactsData(prev => prev.filter(c => c.id !== contactId));
    toast.success('Lead removido!');
  };

  const handleEdit = (contact: FunnelContact) => {
    setEditingContact(contact);
    setFormData({
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
      company: contact.company || '',
      value: contact.value?.toString() || '',
      tags: contact.tags.join(', '),
      stageId: contact.stageId,
      assignedTo: contact.assignedTo,
      source: contact.source,
    });
    setIsEditOpen(true);
  };

  const handleSaveEdit = () => {
    if (!editingContact) return;
    
    setContactsData(prev => prev.map(c => 
      c.id === editingContact.id ? {
        ...c,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        company: formData.company || undefined,
        value: formData.value ? parseFloat(formData.value) : undefined,
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        stageId: formData.stageId,
        assignedTo: formData.assignedTo,
        source: formData.source,
        avatar: formData.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase(),
      } : c
    ));
    
    setIsEditOpen(false);
    setEditingContact(null);
    setFormData(emptyForm);
    toast.success('Lead atualizado com sucesso!');
  };

  const openNewLeadModal = (stageId: string = 'lead') => {
    setFormData({ ...emptyForm, stageId });
    setIsNewLeadOpen(true);
  };

  const handleCreateLead = () => {
    if (!formData.name || !formData.email || !formData.phone) {
      toast.error('Preencha os campos obrigatórios!');
      return;
    }

    const newContact: FunnelContact = {
      id: `new-${Date.now()}`,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      company: formData.company || undefined,
      avatar: formData.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase(),
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
      stageId: formData.stageId,
      value: formData.value ? parseFloat(formData.value) : undefined,
      assignedTo: formData.assignedTo,
      createdAt: new Date(),
      lastActivity: new Date(),
      source: formData.source,
    };

    setContactsData(prev => [...prev, newContact]);
    setIsNewLeadOpen(false);
    setFormData(emptyForm);
    toast.success('Lead criado com sucesso!');
  };

  const getContactsByStage = (stageId: string) => 
    contactsData.filter(c => c.stageId === stageId);

  const getStageValue = (stageId: string) => 
    getContactsByStage(stageId).reduce((acc, c) => acc + (c.value || 0), 0);

  const stageColors = [
    { value: 'slate', label: 'Cinza' },
    { value: 'blue', label: 'Azul' },
    { value: 'indigo', label: 'Índigo' },
    { value: 'purple', label: 'Roxo' },
    { value: 'pink', label: 'Rosa' },
    { value: 'red', label: 'Vermelho' },
    { value: 'orange', label: 'Laranja' },
    { value: 'yellow', label: 'Amarelo' },
    { value: 'emerald', label: 'Verde' },
    { value: 'teal', label: 'Turquesa' },
  ];

  return (
    <MainLayout>
      <div className="p-6 lg:p-8 h-screen flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Funil de Vendas</h1>
            <p className="text-muted-foreground mt-1">
              Arraste os cards entre as colunas para mover leads
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => setIsNewStageOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Nova Etapa
            </Button>
            <Button onClick={() => openNewLeadModal()}>
              <Plus className="w-4 h-4 mr-2" />
              Novo Lead
            </Button>
          </div>
        </div>

        <ScrollArea className="flex-1 pb-4">
          <div className="flex gap-4 min-h-[calc(100vh-200px)]">
            {stages.map((stage) => {
              const stageContacts = getContactsByStage(stage.id);
              const stageValue = getStageValue(stage.id);
              const isDragOver = dragOverStageId === stage.id;

              return (
                <div 
                  key={stage.id} 
                  className="flex-shrink-0 w-[300px] flex flex-col"
                  onDragOver={(e) => handleDragOver(e, stage.id)}
                  onDragLeave={handleDragLeave}
                  onDrop={(e) => handleDrop(e, stage.id)}
                >
                  {/* Stage Header */}
                  <div className={cn(
                    'rounded-t-lg p-3 border-b-2 border-border',
                    getColorClasses(stage.color).headerBg
                  )}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 flex-1">
                        <span className={cn('w-3 h-3 rounded-full', getColorClasses(stage.color).dot)} />
                        {editingStageId === stage.id ? (
                          <div className="flex items-center gap-1 flex-1">
                            <Input
                              value={editingStageName}
                              onChange={(e) => setEditingStageName(e.target.value)}
                              className="h-7 text-sm"
                              autoFocus
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSaveStageName();
                                if (e.key === 'Escape') handleCancelEditStage();
                              }}
                            />
                            <Button variant="ghost" size="icon" className="w-6 h-6" onClick={handleSaveStageName}>
                              <Check className="w-3.5 h-3.5 text-success" />
                            </Button>
                            <Button variant="ghost" size="icon" className="w-6 h-6" onClick={handleCancelEditStage}>
                              <X className="w-3.5 h-3.5 text-destructive" />
                            </Button>
                          </div>
                        ) : (
                          <>
                            <h3 className="font-semibold text-foreground">{stage.name}</h3>
                            <span className="text-xs bg-secondary text-secondary-foreground px-1.5 py-0.5 rounded">
                              {stageContacts.length}
                            </span>
                          </>
                        )}
                      </div>
                      {editingStageId !== stage.id && (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="w-6 h-6">
                              <Settings className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => openNewLeadModal(stage.id)}>
                              <Plus className="w-3.5 h-3.5 mr-2" />
                              Adicionar Lead
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEditStageName(stage.id)}>
                              <Pencil className="w-3.5 h-3.5 mr-2" />
                              Renomear
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                              onClick={() => handleDeleteStage(stage.id)} 
                              className="text-destructive"
                              disabled={stageContacts.length > 0}
                            >
                              <Trash2 className="w-3.5 h-3.5 mr-2" />
                              Excluir Etapa
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                    </div>
                    {stageValue > 0 && (
                      <p className="text-sm text-muted-foreground mt-1">
                        R$ {stageValue.toLocaleString('pt-BR')}
                      </p>
                    )}
                  </div>

                  {/* Cards Container */}
                  <div 
                    className={cn(
                      'flex-1 rounded-b-lg p-2 space-y-2 transition-all border-2 border-transparent',
                      getColorClasses(stage.color).bodyBg,
                      isDragOver && 'border-primary/50 bg-primary/10'
                    )}
                    onDragEnd={handleDragEnd}
                  >
                    {stageContacts.map((contact) => (
                      <FunnelCard
                        key={contact.id}
                        contact={contact}
                        stages={stages}
                        onDelete={handleDelete}
                        onEdit={handleEdit}
                        onDragStart={handleDragStart}
                      />
                    ))}
                    {stageContacts.length === 0 && (
                      <div 
                        className={cn(
                          "text-center py-8 text-muted-foreground border-2 border-dashed rounded-lg cursor-pointer transition-colors",
                          isDragOver ? "border-primary bg-primary/10" : "border-border hover:border-primary/50 hover:bg-primary/5"
                        )}
                        onClick={() => openNewLeadModal(stage.id)}
                      >
                        <Plus className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
                        <p className="text-sm">Adicionar lead</p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>

      {/* New Stage Dialog */}
      <Dialog open={isNewStageOpen} onOpenChange={setIsNewStageOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Nova Etapa</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="stage-name">Nome da Etapa</Label>
              <Input
                id="stage-name"
                value={newStageName}
                onChange={(e) => setNewStageName(e.target.value)}
                placeholder="Ex: Em Negociação"
              />
            </div>
            <div className="space-y-2">
              <Label>Cor</Label>
              <div className="flex flex-wrap gap-2">
                {stageColors.map((color) => (
                  <button
                    key={color.value}
                    onClick={() => setNewStageColor(color.value)}
                    className={cn(
                      'w-8 h-8 rounded-full transition-all',
                      getColorClasses(color.value).dot,
                      newStageColor === color.value && 'ring-2 ring-offset-2 ring-primary'
                    )}
                    title={color.label}
                  />
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsNewStageOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleAddStage}>
              Adicionar Etapa
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* New Lead Dialog */}
      <Dialog open={isNewLeadOpen} onOpenChange={setIsNewLeadOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Novo Lead</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Nome completo"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Empresa</Label>
                <Input
                  id="company"
                  value={formData.company}
                  onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                  placeholder="Nome da empresa"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="email@exemplo.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Telefone *</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="(11) 99999-9999"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="value">Valor Estimado (R$)</Label>
                <Input
                  id="value"
                  type="number"
                  value={formData.value}
                  onChange={(e) => setFormData(prev => ({ ...prev, value: e.target.value }))}
                  placeholder="50000"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="stage">Etapa</Label>
                <Select value={formData.stageId} onValueChange={(v) => setFormData(prev => ({ ...prev, stageId: v }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {stages.map(stage => (
                      <SelectItem key={stage.id} value={stage.id}>{stage.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="assignedTo">Responsável</Label>
                <Select value={formData.assignedTo} onValueChange={(v) => setFormData(prev => ({ ...prev, assignedTo: v }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {sellers.map(seller => (
                      <SelectItem key={seller.id} value={seller.id}>{seller.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="source">Origem</Label>
                <Select value={formData.source} onValueChange={(v) => setFormData(prev => ({ ...prev, source: v }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Manual">Manual</SelectItem>
                    <SelectItem value="Google Ads">Google Ads</SelectItem>
                    <SelectItem value="Facebook">Facebook</SelectItem>
                    <SelectItem value="Instagram">Instagram</SelectItem>
                    <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                    <SelectItem value="Site">Site</SelectItem>
                    <SelectItem value="Indicação">Indicação</SelectItem>
                    <SelectItem value="WhatsApp">WhatsApp</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="tags">Tags (separadas por vírgula)</Label>
              <Input
                id="tags"
                value={formData.tags}
                onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value }))}
                placeholder="Piscina, Residencial, Alto Valor"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsNewLeadOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleCreateLead}>
              Criar Lead
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Lead Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Editar Lead</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Nome *</Label>
                <Input
                  id="edit-name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Nome completo"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-company">Empresa</Label>
                <Input
                  id="edit-company"
                  value={formData.company}
                  onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                  placeholder="Nome da empresa"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-email">Email *</Label>
                <Input
                  id="edit-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="email@exemplo.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-phone">Telefone *</Label>
                <Input
                  id="edit-phone"
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="(11) 99999-9999"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-value">Valor Estimado (R$)</Label>
                <Input
                  id="edit-value"
                  type="number"
                  value={formData.value}
                  onChange={(e) => setFormData(prev => ({ ...prev, value: e.target.value }))}
                  placeholder="50000"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-stage">Etapa</Label>
                <Select value={formData.stageId} onValueChange={(v) => setFormData(prev => ({ ...prev, stageId: v }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {stages.map(stage => (
                      <SelectItem key={stage.id} value={stage.id}>{stage.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-assignedTo">Responsável</Label>
                <Select value={formData.assignedTo} onValueChange={(v) => setFormData(prev => ({ ...prev, assignedTo: v }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {sellers.map(seller => (
                      <SelectItem key={seller.id} value={seller.id}>{seller.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-source">Origem</Label>
                <Select value={formData.source} onValueChange={(v) => setFormData(prev => ({ ...prev, source: v }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Manual">Manual</SelectItem>
                    <SelectItem value="Google Ads">Google Ads</SelectItem>
                    <SelectItem value="Facebook">Facebook</SelectItem>
                    <SelectItem value="Instagram">Instagram</SelectItem>
                    <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                    <SelectItem value="Site">Site</SelectItem>
                    <SelectItem value="Indicação">Indicação</SelectItem>
                    <SelectItem value="WhatsApp">WhatsApp</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-tags">Tags (separadas por vírgula)</Label>
              <Input
                id="edit-tags"
                value={formData.tags}
                onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value }))}
                placeholder="Piscina, Residencial, Alto Valor"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSaveEdit}>
              Salvar Alterações
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
