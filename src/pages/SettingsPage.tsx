import { MainLayout } from '@/components/layout/MainLayout';
import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from 'next-themes';
import { useAuth } from '@/contexts/AuthContext';
import { 
  User, Building, Bell, Lock, Palette, Users, Target, 
  Zap, CreditCard, HelpCircle, Save, Plus, Trash2, 
  Edit2, Check, X, Mail, Phone, Globe, LogOut, Camera, RefreshCw
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { sellers } from '@/data/mockData';
import { usePrimaryColor, availableColors } from '@/contexts/ColorContext';

interface FunnelStage {
  id: string;
  name: string;
  color: string;
  order: number;
}

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'seller';
  avatar: string;
  active: boolean;
}

export default function SettingsPage() {
  const navigate = useNavigate();
  const { user, profile: authProfile, signOut, uploadAvatar, updateProfile } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  
  // Profile State - initialize from auth profile
  const [profile, setProfile] = useState({
    name: authProfile?.full_name || user?.email?.split('@')[0] || 'Usuário',
    email: user?.email || '',
    phone: authProfile?.phone || '(11) 99999-1234',
    role: authProfile?.role || 'Usuário',
  });

  // Company State
  const [company, setCompany] = useState({
    name: 'Piscinas Premium',
    cnpj: '12.345.678/0001-90',
    address: 'Av. Paulista, 1000 - São Paulo, SP',
    website: 'www.piscinaspremium.com.br',
    phone: '(11) 3000-1234',
  });

  // Notifications State
  const [notifications, setNotifications] = useState({
    emailNewLead: true,
    emailDailyReport: true,
    emailWeeklyReport: false,
    pushNewMessage: true,
    pushMention: true,
    pushReminder: true,
    smsUrgent: false,
  });

  // Goals State
  const [goals, setGoals] = useState({
    monthlyRevenue: 500000,
    monthlySales: 15,
    responseTime: 30,
    conversionRate: 25,
  });

  // Funnel Stages State
  const [funnelStages, setFunnelStages] = useState<FunnelStage[]>([
    { id: '1', name: 'Lead', color: 'bg-muted-foreground', order: 1 },
    { id: '2', name: 'Engajado', color: 'bg-accent', order: 2 },
    { id: '3', name: 'Qualificado', color: 'bg-primary/70', order: 3 },
    { id: '4', name: 'Oportunidade', color: 'bg-primary', order: 4 },
    { id: '5', name: 'Ganho', color: 'bg-success', order: 5 },
    { id: '6', name: 'Perdido', color: 'bg-destructive', order: 6 },
  ]);
  const [editingStage, setEditingStage] = useState<string | null>(null);
  const [newStageName, setNewStageName] = useState('');

  // Team Members State
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    { id: '1', name: 'Carlos Silva', email: 'carlos@clium.com', role: 'admin', avatar: 'CS', active: true },
    { id: '2', name: 'Ana Paula', email: 'ana@clium.com', role: 'manager', avatar: 'AP', active: true },
    { id: '3', name: 'Roberto Lima', email: 'roberto@clium.com', role: 'seller', avatar: 'RL', active: true },
    { id: '4', name: 'Mariana Costa', email: 'mariana@clium.com', role: 'seller', avatar: 'MC', active: true },
  ]);

  // Integrations State
  const [integrations, setIntegrations] = useState({
    whatsapp: true,
    instagram: false,
    facebook: false,
    googleAds: true,
    zapier: false,
  });

  // Theme State - using next-themes
  const { theme, setTheme } = useTheme();
  
  // Primary Color
  const { primaryColor, setPrimaryColor } = usePrimaryColor();

  // Handlers
  const handleSaveProfile = async () => {
    await updateProfile({
      full_name: profile.name,
      phone: profile.phone,
    });
    toast.success('Perfil atualizado com sucesso!');
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Por favor, selecione uma imagem');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Imagem deve ter no máximo 5MB');
      return;
    }

    setIsUploading(true);
    const { error } = await uploadAvatar(file);
    setIsUploading(false);

    if (error) {
      toast.error('Erro ao fazer upload da foto');
    } else {
      toast.success('Foto atualizada com sucesso!');
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/auth');
  };

  const handleSwitchAccount = async () => {
    await signOut();
    navigate('/auth?mode=login');
  };

  const handleSaveCompany = () => {
    toast.success('Dados da empresa atualizados!');
  };

  const handleSaveNotifications = () => {
    toast.success('Preferências de notificação salvas!');
  };

  const handleSaveGoals = () => {
    toast.success('Metas atualizadas com sucesso!');
  };

  const handleAddStage = () => {
    if (!newStageName.trim()) return;
    const newStage: FunnelStage = {
      id: `new-${Date.now()}`,
      name: newStageName,
      color: 'bg-primary',
      order: funnelStages.length + 1,
    };
    setFunnelStages(prev => [...prev, newStage]);
    setNewStageName('');
    toast.success('Etapa adicionada!');
  };

  const handleDeleteStage = (id: string) => {
    setFunnelStages(prev => prev.filter(s => s.id !== id));
    toast.success('Etapa removida!');
  };

  const handleUpdateStage = (id: string, name: string) => {
    setFunnelStages(prev => prev.map(s => s.id === id ? { ...s, name } : s));
    setEditingStage(null);
    toast.success('Etapa atualizada!');
  };

  const handleToggleMember = (id: string) => {
    setTeamMembers(prev => prev.map(m => m.id === id ? { ...m, active: !m.active } : m));
    toast.success('Status do membro atualizado!');
  };

  const handleChangeRole = (id: string, role: TeamMember['role']) => {
    setTeamMembers(prev => prev.map(m => m.id === id ? { ...m, role } : m));
    toast.success('Papel atualizado!');
  };

  const handleToggleIntegration = (key: keyof typeof integrations) => {
    setIntegrations(prev => ({ ...prev, [key]: !prev[key] }));
    toast.success(integrations[key] ? 'Integração desativada' : 'Integração ativada!');
  };

  return (
    <MainLayout>
      <div className="p-6 lg:p-8 max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Configurações</h1>
          <p className="text-muted-foreground mt-1">
            Gerencie sua conta, equipe e preferências do sistema
          </p>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 gap-1">
            <TabsTrigger value="profile" className="gap-1.5">
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">Perfil</span>
            </TabsTrigger>
            <TabsTrigger value="company" className="gap-1.5">
              <Building className="w-4 h-4" />
              <span className="hidden sm:inline">Empresa</span>
            </TabsTrigger>
            <TabsTrigger value="team" className="gap-1.5">
              <Users className="w-4 h-4" />
              <span className="hidden sm:inline">Equipe</span>
            </TabsTrigger>
            <TabsTrigger value="funnel" className="gap-1.5">
              <Target className="w-4 h-4" />
              <span className="hidden sm:inline">Funil</span>
            </TabsTrigger>
            <TabsTrigger value="goals" className="gap-1.5">
              <Target className="w-4 h-4" />
              <span className="hidden sm:inline">Metas</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-1.5">
              <Bell className="w-4 h-4" />
              <span className="hidden sm:inline">Notificações</span>
            </TabsTrigger>
            <TabsTrigger value="integrations" className="gap-1.5">
              <Zap className="w-4 h-4" />
              <span className="hidden sm:inline">Integrações</span>
            </TabsTrigger>
            <TabsTrigger value="appearance" className="gap-1.5">
              <Palette className="w-4 h-4" />
              <span className="hidden sm:inline">Aparência</span>
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>Informações do Perfil</CardTitle>
                <CardDescription>Atualize suas informações pessoais</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden border-4 border-border">
                      {authProfile?.avatar_url ? (
                        <img 
                          src={authProfile.avatar_url} 
                          alt="Avatar" 
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-2xl font-bold text-primary">
                          {profile.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isUploading}
                      className="absolute bottom-0 right-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center hover:bg-primary/90 transition-colors shadow-md"
                    >
                      {isUploading ? (
                        <RefreshCw className="w-4 h-4 animate-spin" />
                      ) : (
                        <Camera className="w-4 h-4" />
                      )}
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarUpload}
                      className="hidden"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isUploading}
                    >
                      <Camera className="w-4 h-4 mr-2" />
                      {isUploading ? 'Enviando...' : 'Alterar foto'}
                    </Button>
                    <p className="text-xs text-muted-foreground">JPG, PNG até 5MB</p>
                  </div>
                </div>
                <Separator />
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="profile-name">Nome completo</Label>
                    <Input 
                      id="profile-name"
                      value={profile.name}
                      onChange={(e) => setProfile(p => ({ ...p, name: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="profile-email">Email</Label>
                    <Input 
                      id="profile-email"
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile(p => ({ ...p, email: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="profile-phone">Telefone</Label>
                    <Input 
                      id="profile-phone"
                      value={profile.phone}
                      onChange={(e) => setProfile(p => ({ ...p, phone: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Papel</Label>
                    <Input value={profile.role} disabled className="bg-muted" />
                  </div>
                </div>
                <Separator />
                <div className="space-y-4">
                  <h4 className="font-medium">Segurança</h4>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Alterar senha</p>
                      <p className="text-sm text-muted-foreground">Última alteração há 30 dias</p>
                    </div>
                    <Button variant="outline">Alterar</Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Autenticação em dois fatores</p>
                      <p className="text-sm text-muted-foreground">Adicione uma camada extra de segurança</p>
                    </div>
                    <Switch />
                  </div>
                </div>
                <Separator />
                <div className="space-y-4">
                  <h4 className="font-medium">Conta</h4>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Trocar de conta</p>
                      <p className="text-sm text-muted-foreground">Fazer login com outra conta</p>
                    </div>
                    <Button variant="outline" onClick={handleSwitchAccount}>
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Trocar
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-destructive">Sair da conta</p>
                      <p className="text-sm text-muted-foreground">Encerrar sua sessão atual</p>
                    </div>
                    <Button variant="destructive" onClick={handleSignOut}>
                      <LogOut className="w-4 h-4 mr-2" />
                      Sair
                    </Button>
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button onClick={handleSaveProfile}>
                    <Save className="w-4 h-4 mr-2" />
                    Salvar Alterações
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Company Tab */}
          <TabsContent value="company">
            <Card>
              <CardHeader>
                <CardTitle>Dados da Empresa</CardTitle>
                <CardDescription>Informações da sua empresa no sistema</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="company-name">Nome da Empresa</Label>
                    <Input 
                      id="company-name"
                      value={company.name}
                      onChange={(e) => setCompany(c => ({ ...c, name: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company-cnpj">CNPJ</Label>
                    <Input 
                      id="company-cnpj"
                      value={company.cnpj}
                      onChange={(e) => setCompany(c => ({ ...c, cnpj: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="company-address">Endereço</Label>
                    <Input 
                      id="company-address"
                      value={company.address}
                      onChange={(e) => setCompany(c => ({ ...c, address: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company-website">Website</Label>
                    <Input 
                      id="company-website"
                      value={company.website}
                      onChange={(e) => setCompany(c => ({ ...c, website: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company-phone">Telefone</Label>
                    <Input 
                      id="company-phone"
                      value={company.phone}
                      onChange={(e) => setCompany(c => ({ ...c, phone: e.target.value }))}
                    />
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button onClick={handleSaveCompany}>
                    <Save className="w-4 h-4 mr-2" />
                    Salvar Alterações
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Team Tab */}
          <TabsContent value="team">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Membros da Equipe</CardTitle>
                  <CardDescription>Gerencie os usuários com acesso ao sistema</CardDescription>
                </div>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Convidar Membro
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {teamMembers.map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-4 rounded-lg border border-border">
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-10 h-10 rounded-full flex items-center justify-center",
                          member.active ? "bg-primary/10" : "bg-muted"
                        )}>
                          <span className={cn(
                            "text-sm font-semibold",
                            member.active ? "text-primary" : "text-muted-foreground"
                          )}>{member.avatar}</span>
                        </div>
                        <div>
                          <p className={cn(
                            "font-medium",
                            !member.active && "text-muted-foreground"
                          )}>{member.name}</p>
                          <p className="text-sm text-muted-foreground">{member.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Select 
                          value={member.role} 
                          onValueChange={(v) => handleChangeRole(member.id, v as TeamMember['role'])}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="admin">Admin</SelectItem>
                            <SelectItem value="manager">Gerente</SelectItem>
                            <SelectItem value="seller">Vendedor</SelectItem>
                          </SelectContent>
                        </Select>
                        <Switch 
                          checked={member.active}
                          onCheckedChange={() => handleToggleMember(member.id)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Funnel Tab */}
          <TabsContent value="funnel">
            <Card>
              <CardHeader>
                <CardTitle>Etapas do Funil</CardTitle>
                <CardDescription>Configure as etapas do seu funil de vendas</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {funnelStages.map((stage) => (
                  <div key={stage.id} className="flex items-center justify-between p-4 rounded-lg border border-border">
                    <div className="flex items-center gap-3">
                      <div className={cn("w-3 h-3 rounded-full", stage.color)} />
                      {editingStage === stage.id ? (
                        <Input
                          value={stage.name}
                          onChange={(e) => setFunnelStages(prev => 
                            prev.map(s => s.id === stage.id ? { ...s, name: e.target.value } : s)
                          )}
                          className="w-48"
                          autoFocus
                        />
                      ) : (
                        <span className="font-medium">{stage.name}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {editingStage === stage.id ? (
                        <>
                          <Button size="icon" variant="ghost" onClick={() => handleUpdateStage(stage.id, stage.name)}>
                            <Check className="w-4 h-4 text-success" />
                          </Button>
                          <Button size="icon" variant="ghost" onClick={() => setEditingStage(null)}>
                            <X className="w-4 h-4 text-destructive" />
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button size="icon" variant="ghost" onClick={() => setEditingStage(stage.id)}>
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button 
                            size="icon" 
                            variant="ghost" 
                            onClick={() => handleDeleteStage(stage.id)}
                            disabled={['1', '5', '6'].includes(stage.id)}
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
                <div className="flex items-center gap-2 pt-4">
                  <Input
                    placeholder="Nome da nova etapa"
                    value={newStageName}
                    onChange={(e) => setNewStageName(e.target.value)}
                    className="flex-1"
                  />
                  <Button onClick={handleAddStage}>
                    <Plus className="w-4 h-4 mr-2" />
                    Adicionar Etapa
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Goals Tab */}
          <TabsContent value="goals">
            <Card>
              <CardHeader>
                <CardTitle>Metas</CardTitle>
                <CardDescription>Defina as metas mensais da equipe</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="goal-revenue">Meta de Receita Mensal (R$)</Label>
                    <Input 
                      id="goal-revenue"
                      type="number"
                      value={goals.monthlyRevenue}
                      onChange={(e) => setGoals(g => ({ ...g, monthlyRevenue: parseInt(e.target.value) || 0 }))}
                    />
                    <p className="text-xs text-muted-foreground">Meta atual: R$ {goals.monthlyRevenue.toLocaleString('pt-BR')}</p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="goal-sales">Meta de Vendas Mensais</Label>
                    <Input 
                      id="goal-sales"
                      type="number"
                      value={goals.monthlySales}
                      onChange={(e) => setGoals(g => ({ ...g, monthlySales: parseInt(e.target.value) || 0 }))}
                    />
                    <p className="text-xs text-muted-foreground">Quantidade de vendas fechadas</p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="goal-response">Tempo Máximo de Resposta (min)</Label>
                    <Input 
                      id="goal-response"
                      type="number"
                      value={goals.responseTime}
                      onChange={(e) => setGoals(g => ({ ...g, responseTime: parseInt(e.target.value) || 0 }))}
                    />
                    <p className="text-xs text-muted-foreground">Tempo entre qualificação IA e resposta humana</p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="goal-conversion">Meta de Conversão (%)</Label>
                    <Input 
                      id="goal-conversion"
                      type="number"
                      value={goals.conversionRate}
                      onChange={(e) => setGoals(g => ({ ...g, conversionRate: parseInt(e.target.value) || 0 }))}
                    />
                    <p className="text-xs text-muted-foreground">Taxa de conversão lead → venda</p>
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button onClick={handleSaveGoals}>
                    <Save className="w-4 h-4 mr-2" />
                    Salvar Metas
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Preferências de Notificação</CardTitle>
                <CardDescription>Escolha como e quando deseja ser notificado</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-medium mb-4 flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Email
                  </h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Novo lead</p>
                        <p className="text-sm text-muted-foreground">Receber email quando um novo lead entrar</p>
                      </div>
                      <Switch 
                        checked={notifications.emailNewLead}
                        onCheckedChange={(v) => setNotifications(n => ({ ...n, emailNewLead: v }))}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Relatório diário</p>
                        <p className="text-sm text-muted-foreground">Resumo diário de atividades às 18h</p>
                      </div>
                      <Switch 
                        checked={notifications.emailDailyReport}
                        onCheckedChange={(v) => setNotifications(n => ({ ...n, emailDailyReport: v }))}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Relatório semanal</p>
                        <p className="text-sm text-muted-foreground">Resumo semanal toda segunda-feira</p>
                      </div>
                      <Switch 
                        checked={notifications.emailWeeklyReport}
                        onCheckedChange={(v) => setNotifications(n => ({ ...n, emailWeeklyReport: v }))}
                      />
                    </div>
                  </div>
                </div>
                <Separator />
                <div>
                  <h4 className="font-medium mb-4 flex items-center gap-2">
                    <Bell className="w-4 h-4" />
                    Push
                  </h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Nova mensagem</p>
                        <p className="text-sm text-muted-foreground">Notificar quando receber mensagens</p>
                      </div>
                      <Switch 
                        checked={notifications.pushNewMessage}
                        onCheckedChange={(v) => setNotifications(n => ({ ...n, pushNewMessage: v }))}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Menções</p>
                        <p className="text-sm text-muted-foreground">Quando alguém mencionar você</p>
                      </div>
                      <Switch 
                        checked={notifications.pushMention}
                        onCheckedChange={(v) => setNotifications(n => ({ ...n, pushMention: v }))}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Lembretes</p>
                        <p className="text-sm text-muted-foreground">Alertas de tarefas e compromissos</p>
                      </div>
                      <Switch 
                        checked={notifications.pushReminder}
                        onCheckedChange={(v) => setNotifications(n => ({ ...n, pushReminder: v }))}
                      />
                    </div>
                  </div>
                </div>
                <Separator />
                <div>
                  <h4 className="font-medium mb-4 flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    SMS
                  </h4>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Alertas urgentes</p>
                      <p className="text-sm text-muted-foreground">Apenas para situações críticas</p>
                    </div>
                    <Switch 
                      checked={notifications.smsUrgent}
                      onCheckedChange={(v) => setNotifications(n => ({ ...n, smsUrgent: v }))}
                    />
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button onClick={handleSaveNotifications}>
                    <Save className="w-4 h-4 mr-2" />
                    Salvar Preferências
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Integrations Tab */}
          <TabsContent value="integrations">
            <Card>
              <CardHeader>
                <CardTitle>Integrações</CardTitle>
                <CardDescription>Conecte o Clium com outras ferramentas</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { key: 'whatsapp', name: 'WhatsApp Business', desc: 'Receba e envie mensagens pelo WhatsApp', logo: '/integrations/whatsapp.png' },
                  { key: 'instagram', name: 'Instagram', desc: 'Integre mensagens do Instagram Direct', logo: '/integrations/instagram.jfif' },
                  { key: 'facebook', name: 'Facebook Messenger', desc: 'Receba mensagens do Messenger', logo: '/integrations/messenger.jfif' },
                  { key: 'googleAds', name: 'Google Ads', desc: 'Importe leads do Google Ads automaticamente', logo: '/integrations/google-ads.png' },
                  { key: 'zapier', name: 'Zapier', desc: 'Conecte com +5000 aplicativos', logo: '/integrations/zapier.png' },
                ].map((integration) => (
                  <div key={integration.key} className="flex items-center justify-between p-4 rounded-lg border border-border">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-background flex items-center justify-center overflow-hidden">
                        <img 
                          src={integration.logo} 
                          alt={integration.name} 
                          className="w-8 h-8 object-contain"
                        />
                      </div>
                      <div>
                        <p className="font-medium">{integration.name}</p>
                        <p className="text-sm text-muted-foreground">{integration.desc}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={cn(
                        "text-xs px-2 py-1 rounded-full",
                        integrations[integration.key as keyof typeof integrations] 
                          ? "bg-success/10 text-success" 
                          : "bg-muted text-muted-foreground"
                      )}>
                        {integrations[integration.key as keyof typeof integrations] ? 'Conectado' : 'Desconectado'}
                      </span>
                      <Switch
                        checked={integrations[integration.key as keyof typeof integrations]}
                        onCheckedChange={() => handleToggleIntegration(integration.key as keyof typeof integrations)}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Appearance Tab */}
          <TabsContent value="appearance">
            <Card>
              <CardHeader>
                <CardTitle>Aparência</CardTitle>
                <CardDescription>Personalize a interface do Clium</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-medium mb-4">Tema</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {['light', 'dark'].map((t) => (
                      <div
                        key={t}
                        onClick={() => setTheme(t)}
                        className={cn(
                          "p-4 rounded-lg border-2 cursor-pointer transition-all",
                          theme === t ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                        )}
                      >
                        <div className={cn(
                          "w-full h-20 rounded mb-3 border",
                          t === 'light' && "bg-white",
                          t === 'dark' && "bg-slate-900"
                        )} />
                        <p className="font-medium text-center">{t === 'light' ? 'Claro' : 'Escuro'}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <Separator />
                <div>
                  <h4 className="font-medium mb-4">Cor Primária</h4>
                  <div className="flex gap-3">
                    {availableColors.map((color) => (
                      <button
                        key={color.id}
                        onClick={() => {
                          setPrimaryColor(color.id);
                          toast.success(`Cor alterada para ${color.name}`);
                        }}
                        className={cn(
                          "w-10 h-10 rounded-full cursor-pointer transition-all hover:scale-110",
                          color.class,
                          primaryColor === color.id && "ring-2 ring-offset-2 ring-foreground"
                        )}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Modo compacto</p>
                    <p className="text-sm text-muted-foreground">Reduz espaçamentos e tamanho de fontes</p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Animações</p>
                    <p className="text-sm text-muted-foreground">Ativar transições e animações</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}
