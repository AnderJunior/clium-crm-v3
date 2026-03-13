import { MainLayout } from '@/components/layout/MainLayout';
import { useState } from 'react';
import { contacts, sellers, funnelStages, Contact } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { Search, Filter, Plus, MoreVertical, Mail, Phone, Building2, Tag, Calendar, ChevronDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

function getStageLabel(stage: Contact['stage']) {
  const stageData = funnelStages.find(s => s.id === stage);
  return stageData?.name || stage;
}

function getStageColor(stage: Contact['stage']) {
  switch (stage) {
    case 'lead': return 'bg-muted text-muted-foreground';
    case 'engaged': return 'bg-accent/20 text-accent';
    case 'qualified': return 'bg-primary/20 text-primary';
    case 'opportunity': return 'bg-primary/30 text-primary';
    case 'won': return 'bg-success/20 text-success';
    case 'lost': return 'bg-destructive/20 text-destructive';
    default: return 'bg-muted text-muted-foreground';
  }
}

function getSellerName(id: string) {
  return sellers.find(s => s.id === id)?.name || 'Não atribuído';
}

export default function ContactsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStage, setSelectedStage] = useState<string>('all');
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = 
      contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.company?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStage = selectedStage === 'all' || contact.stage === selectedStage;
    return matchesSearch && matchesStage;
  });

  return (
    <MainLayout>
      <div className="flex h-screen">
        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          <div className="p-6 border-b border-border">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Contatos</h1>
                <p className="text-muted-foreground">{filteredContacts.length} contatos encontrados</p>
              </div>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Novo Contato
              </Button>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por nome, email ou empresa..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">
                    <Filter className="w-4 h-4 mr-2" />
                    {selectedStage === 'all' ? 'Todas etapas' : getStageLabel(selectedStage as Contact['stage'])}
                    <ChevronDown className="w-4 h-4 ml-2" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => setSelectedStage('all')}>Todas etapas</DropdownMenuItem>
                  {funnelStages.map(stage => (
                    <DropdownMenuItem key={stage.id} onClick={() => setSelectedStage(stage.id)}>
                      {stage.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <ScrollArea className="flex-1">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Contato</TableHead>
                  <TableHead>Empresa</TableHead>
                  <TableHead>Etapa</TableHead>
                  <TableHead>Valor</TableHead>
                  <TableHead>Responsável</TableHead>
                  <TableHead>Última atividade</TableHead>
                  <TableHead className="w-10"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredContacts.map((contact) => (
                  <TableRow 
                    key={contact.id} 
                    className="cursor-pointer hover:bg-secondary/50"
                    onClick={() => setSelectedContact(contact)}
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-sm font-semibold text-primary">{contact.avatar}</span>
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{contact.name}</p>
                          <p className="text-sm text-muted-foreground">{contact.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="text-foreground">{contact.company || '-'}</span>
                    </TableCell>
                    <TableCell>
                      <span className={cn('px-2.5 py-1 rounded-full text-xs font-medium', getStageColor(contact.stage))}>
                        {getStageLabel(contact.stage)}
                      </span>
                    </TableCell>
                    <TableCell>
                      {contact.value ? (
                        <span className="font-semibold text-success">R$ {contact.value.toLocaleString('pt-BR')}</span>
                      ) : (
                        <span className="text-muted-foreground">-</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <span className="text-foreground">{getSellerName(contact.assignedTo)}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-muted-foreground">
                        {contact.lastActivity.toLocaleDateString('pt-BR')}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" className="w-8 h-8">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>
        </div>

        {/* Contact Detail Sidebar */}
        {selectedContact && (
          <div className="w-96 border-l border-border bg-card p-6 animate-slide-in-left">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-xl font-bold text-primary">{selectedContact.avatar}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{selectedContact.name}</h3>
                  <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', getStageColor(selectedContact.stage))}>
                    {getStageLabel(selectedContact.stage)}
                  </span>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setSelectedContact(null)}>
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm text-foreground">{selectedContact.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Telefone</p>
                  <p className="text-sm text-foreground">{selectedContact.phone}</p>
                </div>
              </div>

              {selectedContact.company && (
                <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
                  <Building2 className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Empresa</p>
                    <p className="text-sm text-foreground">{selectedContact.company}</p>
                  </div>
                </div>
              )}

              {selectedContact.value && (
                <div className="p-4 rounded-lg bg-success/10 border border-success/20">
                  <p className="text-xs text-muted-foreground mb-1">Valor da Oportunidade</p>
                  <p className="text-2xl font-bold text-success">
                    R$ {selectedContact.value.toLocaleString('pt-BR')}
                  </p>
                </div>
              )}

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Tag className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Tags</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {selectedContact.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-secondary text-secondary-foreground rounded text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Histórico</span>
                </div>
                <div className="space-y-2 text-sm">
                  <p className="text-muted-foreground">
                    Criado em: {selectedContact.createdAt.toLocaleDateString('pt-BR')}
                  </p>
                  <p className="text-muted-foreground">
                    Última atividade: {selectedContact.lastActivity.toLocaleDateString('pt-BR')}
                  </p>
                  <p className="text-muted-foreground">
                    Origem: {selectedContact.source}
                  </p>
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <Button className="flex-1">
                  <Mail className="w-4 h-4 mr-2" />
                  Email
                </Button>
                <Button variant="outline" className="flex-1">
                  <Phone className="w-4 h-4 mr-2" />
                  Ligar
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
