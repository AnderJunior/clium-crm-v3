import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { WorkflowSidebar, NodeTemplate } from '@/components/fluxos/WorkflowSidebar';
import { WorkflowCanvas, Connection } from '@/components/fluxos/WorkflowCanvas';
import { WorkflowHeader } from '@/components/fluxos/WorkflowHeader';
import { NodeConfigDialog } from '@/components/fluxos/NodeConfigDialog';
import { WorkflowNodeData } from '@/components/fluxos/WorkflowNode';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Workflow, Play, Pause, MoreVertical, Users, Zap, Clock } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface WorkflowData {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
  nodes: WorkflowNodeData[];
  connections: Connection[];
  createdAt: Date;
  stats: {
    executions: number;
    contacts: number;
  };
}

// Mock workflows
const initialWorkflows: WorkflowData[] = [
  {
    id: '1',
    name: 'Boas-vindas Novo Lead',
    description: 'Envia sequência de boas-vindas para novos leads',
    isActive: true,
    nodes: [
      {
        id: 'node-1',
        type: 'trigger',
        title: 'Novo Lead',
        description: 'Quando um novo lead é criado',
        position: { x: 200, y: 50 },
      },
      {
        id: 'node-2',
        type: 'email',
        title: 'E-mail de Boas-vindas',
        description: 'Envia e-mail inicial',
        position: { x: 200, y: 200 },
      },
      {
        id: 'node-3',
        type: 'delay',
        title: 'Aguardar 2 dias',
        description: 'Espera 48 horas',
        position: { x: 200, y: 350 },
      },
      {
        id: 'node-4',
        type: 'whatsapp',
        title: 'Follow-up WhatsApp',
        description: 'Mensagem de acompanhamento',
        position: { x: 200, y: 500 },
      },
    ],
    connections: [
      { id: 'conn-1', from: 'node-1', to: 'node-2' },
      { id: 'conn-2', from: 'node-2', to: 'node-3' },
      { id: 'conn-3', from: 'node-3', to: 'node-4' },
    ],
    createdAt: new Date('2024-01-15'),
    stats: { executions: 342, contacts: 128 },
  },
  {
    id: '2',
    name: 'Reengajamento Inativos',
    description: 'Reativa leads que não interagiram há 7 dias',
    isActive: false,
    nodes: [],
    connections: [],
    createdAt: new Date('2024-02-20'),
    stats: { executions: 89, contacts: 45 },
  },
  {
    id: '3',
    name: 'Qualificação Automática',
    description: 'Move leads qualificados para próxima etapa',
    isActive: true,
    nodes: [],
    connections: [],
    createdAt: new Date('2024-03-10'),
    stats: { executions: 156, contacts: 67 },
  },
];

export default function FluxosPage() {
  const [workflows, setWorkflows] = useState<WorkflowData[]>(initialWorkflows);
  const [selectedWorkflow, setSelectedWorkflow] = useState<WorkflowData | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [editingNode, setEditingNode] = useState<WorkflowNodeData | null>(null);
  const [isConfigDialogOpen, setIsConfigDialogOpen] = useState(false);

  const handleTemplateDragStart = (e: React.DragEvent, template: NodeTemplate) => {
    e.dataTransfer.setData('application/workflow-template', JSON.stringify(template));
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleAddNode = (node: WorkflowNodeData) => {
    if (!selectedWorkflow) return;
    
    setWorkflows(prev => prev.map(w => 
      w.id === selectedWorkflow.id 
        ? { ...w, nodes: [...w.nodes, node] }
        : w
    ));
    setSelectedWorkflow(prev => prev ? { ...prev, nodes: [...prev.nodes, node] } : null);
    toast.success('Componente adicionado');
  };

  const handleUpdateNode = (node: WorkflowNodeData) => {
    if (!selectedWorkflow) return;

    setWorkflows(prev => prev.map(w => 
      w.id === selectedWorkflow.id 
        ? { ...w, nodes: w.nodes.map(n => n.id === node.id ? node : n) }
        : w
    ));
    setSelectedWorkflow(prev => 
      prev ? { ...prev, nodes: prev.nodes.map(n => n.id === node.id ? node : n) } : null
    );
  };

  const handleDeleteNode = (nodeId: string) => {
    if (!selectedWorkflow) return;

    setWorkflows(prev => prev.map(w => 
      w.id === selectedWorkflow.id 
        ? { 
            ...w, 
            nodes: w.nodes.filter(n => n.id !== nodeId),
            connections: w.connections.filter(c => c.from !== nodeId && c.to !== nodeId)
          }
        : w
    ));
    setSelectedWorkflow(prev => 
      prev ? { 
        ...prev, 
        nodes: prev.nodes.filter(n => n.id !== nodeId),
        connections: prev.connections.filter(c => c.from !== nodeId && c.to !== nodeId)
      } : null
    );
    setSelectedNodeId(null);
    toast.success('Componente removido');
  };

  const handleEditNode = (node: WorkflowNodeData) => {
    setEditingNode(node);
    setIsConfigDialogOpen(true);
  };

  const handleSaveNodeConfig = (node: WorkflowNodeData) => {
    handleUpdateNode(node);
    toast.success('Configuração salva');
  };

  const handleCreateWorkflow = () => {
    const newWorkflow: WorkflowData = {
      id: `workflow-${Date.now()}`,
      name: 'Novo Fluxo',
      description: 'Descrição do fluxo',
      isActive: false,
      nodes: [],
      connections: [],
      createdAt: new Date(),
      stats: { executions: 0, contacts: 0 },
    };
    setWorkflows(prev => [newWorkflow, ...prev]);
    setSelectedWorkflow(newWorkflow);
    toast.success('Novo fluxo criado');
  };

  const handleToggleWorkflowActive = () => {
    if (!selectedWorkflow) return;

    const newStatus = !selectedWorkflow.isActive;
    setWorkflows(prev => prev.map(w => 
      w.id === selectedWorkflow.id ? { ...w, isActive: newStatus } : w
    ));
    setSelectedWorkflow(prev => prev ? { ...prev, isActive: newStatus } : null);
    toast.success(newStatus ? 'Fluxo ativado' : 'Fluxo pausado');
  };

  const handleSaveWorkflow = () => {
    toast.success('Fluxo salvo com sucesso');
  };

  const handleWorkflowNameChange = (name: string) => {
    if (!selectedWorkflow) return;

    setWorkflows(prev => prev.map(w => 
      w.id === selectedWorkflow.id ? { ...w, name } : w
    ));
    setSelectedWorkflow(prev => prev ? { ...prev, name } : null);
  };

  // Workflow list view
  if (!selectedWorkflow) {
    return (
      <MainLayout>
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Fluxos de Automação</h1>
              <p className="text-muted-foreground">
                Crie e gerencie automações para suas vendas
              </p>
            </div>
            <Button onClick={handleCreateWorkflow}>
              <Plus className="w-4 h-4 mr-2" />
              Novo Fluxo
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {workflows.map(workflow => (
              <Card 
                key={workflow.id} 
                className="cursor-pointer hover:border-primary/50 transition-colors"
                onClick={() => setSelectedWorkflow(workflow)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        'p-2 rounded-lg',
                        workflow.isActive ? 'bg-emerald-500/10' : 'bg-muted'
                      )}>
                        <Workflow className={cn(
                          'w-5 h-5',
                          workflow.isActive ? 'text-emerald-500' : 'text-muted-foreground'
                        )} />
                      </div>
                      <div>
                        <CardTitle className="text-base">{workflow.name}</CardTitle>
                        <Badge 
                          variant={workflow.isActive ? 'default' : 'secondary'}
                          className={cn(
                            'mt-1',
                            workflow.isActive && 'bg-emerald-500 hover:bg-emerald-600'
                          )}
                        >
                          {workflow.isActive ? 'Ativo' : 'Inativo'}
                        </Badge>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={(e) => {
                          e.stopPropagation();
                          setWorkflows(prev => prev.map(w => 
                            w.id === workflow.id ? { ...w, isActive: !w.isActive } : w
                          ));
                          toast.success(workflow.isActive ? 'Fluxo pausado' : 'Fluxo ativado');
                        }}>
                          {workflow.isActive ? (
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
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4">
                    {workflow.description}
                  </CardDescription>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Zap className="w-4 h-4" />
                      <span>{workflow.stats.executions} execuções</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{workflow.stats.contacts} contatos</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </MainLayout>
    );
  }

  // Workflow editor view
  return (
    <MainLayout hidePadding>
      <div className="flex flex-col h-[calc(100vh-0px)]">
        <WorkflowHeader
          name={selectedWorkflow.name}
          isActive={selectedWorkflow.isActive}
          onNameChange={handleWorkflowNameChange}
          onToggleActive={handleToggleWorkflowActive}
          onSave={handleSaveWorkflow}
          onBack={() => setSelectedWorkflow(null)}
        />
        
        <div className="flex flex-1 overflow-hidden">
          <WorkflowSidebar onDragStart={handleTemplateDragStart} />
          <WorkflowCanvas
            nodes={selectedWorkflow.nodes}
            connections={selectedWorkflow.connections}
            selectedNodeId={selectedNodeId}
            onSelectNode={setSelectedNodeId}
            onAddNode={handleAddNode}
            onUpdateNode={handleUpdateNode}
            onDeleteNode={handleDeleteNode}
            onEditNode={handleEditNode}
          />
        </div>

        <NodeConfigDialog
          node={editingNode}
          open={isConfigDialogOpen}
          onOpenChange={setIsConfigDialogOpen}
          onSave={handleSaveNodeConfig}
        />
      </div>
    </MainLayout>
  );
}
