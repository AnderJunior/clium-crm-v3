import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  PauseCircle,
  PlayCircle,
  TrendingUp,
  MessageCircle,
  Globe2,
  Mail,
  Instagram,
  Webhook,
} from 'lucide-react';

type ContaStatusGeral = 'ativa' | 'em_risco' | 'suspensa';

interface ContaDetalhada {
  id: string;
  nome: string;
  plano: string;
  statusGeral: ContaStatusGeral;
  statusFinanceiro: 'em_dia' | 'inadimplente' | 'risco';
  dataContratacao: string;
  dataExpiracao: string;
  mrr: number;
  usoIA: 'baixo' | 'moderado' | 'alto';
  integracoesAtivas: number;
  integracoesInstaveis: number;
  alertas: string[];
  // dados da empresa
  cnpj: string;
  email: string;
  telefone: string;
  endereco: string;
  responsavel: string;
}

const CONTAS_DEMO: ContaDetalhada[] = [
  {
    id: 'clium-001',
    nome: 'Horizonte Construtora LTDA',
    plano: 'Scale Anual',
    statusGeral: 'ativa',
    statusFinanceiro: 'em_dia',
    dataContratacao: '2024-01-10',
    dataExpiracao: '2025-01-10',
    mrr: 8200,
    usoIA: 'alto',
    integracoesAtivas: 4,
    integracoesInstaveis: 0,
    alertas: ['Uso intenso de IA', 'Conta estratégica — alto MRR'],
    cnpj: '12.345.678/0001-90',
    email: 'financeiro@horizonteconstrutora.com.br',
    telefone: '(11) 4000-1234',
    endereco: 'Av. Paulista, 1000 - São Paulo/SP',
    responsavel: 'Carlos Silva',
  },
  {
    id: 'clium-002',
    nome: 'Hotel Beira Mar',
    plano: 'Growth Mensal',
    statusGeral: 'em_risco',
    statusFinanceiro: 'inadimplente',
    dataContratacao: '2023-11-05',
    dataExpiracao: '2024-11-05',
    mrr: 5600,
    usoIA: 'moderado',
    integracoesAtivas: 3,
    integracoesInstaveis: 1,
    alertas: ['Cobrança vencida há 7 dias', 'Integração de WhatsApp instável'],
    cnpj: '98.765.432/0001-10',
    email: 'contato@hotelbeiramar.com.br',
    telefone: '(85) 3333-9090',
    endereco: 'Av. Beira Mar, 2500 - Fortaleza/CE',
    responsavel: 'Maria Santos',
  },
  {
    id: 'clium-003',
    nome: 'Ferreira Engenharia',
    plano: 'Enterprise Anual',
    statusGeral: 'ativa',
    statusFinanceiro: 'em_dia',
    dataContratacao: '2023-09-18',
    dataExpiracao: '2024-09-18',
    mrr: 15200,
    usoIA: 'alto',
    integracoesAtivas: 5,
    integracoesInstaveis: 0,
    alertas: ['Conta premium — prioridade máxima de suporte'],
    cnpj: '45.678.910/0001-55',
    email: 'financeiro@ferreiraengenharia.com',
    telefone: '(21) 3555-1212',
    endereco: 'Rua das Laranjeiras, 500 - Rio de Janeiro/RJ',
    responsavel: 'Marcos Ferreira',
  },
];

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

const formatDate = (value: string) =>
  new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(
    new Date(value),
  );

function statusLabel(status: ContaStatusGeral) {
  switch (status) {
    case 'ativa':
      return 'Ativa';
    case 'em_risco':
      return 'Em risco';
    case 'suspensa':
      return 'Suspensa';
    default:
      return status;
  }
}

function statusColor(status: ContaStatusGeral) {
  switch (status) {
    case 'ativa':
      return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    case 'em_risco':
      return 'bg-amber-100 text-amber-800 border-amber-200';
    case 'suspensa':
      return 'bg-rose-100 text-rose-800 border-rose-200';
    default:
      return '';
  }
}

export default function AdminContaPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [abaAtiva, setAbaAtiva] = useState('resumo');

  const conta = useMemo(
    () => CONTAS_DEMO.find((c) => c.id === id) ?? CONTAS_DEMO[0],
    [id],
  );

  const handleSuspender = () => {
    // placeholder de ação crítica
    window.alert('Suspensão simulada da conta (apenas mock visual).');
  };

  const handleReativar = () => {
    window.alert('Reativação simulada da conta (apenas mock visual).');
  };

  return (
    <AdminLayout>
      <div className="p-6 lg:p-8 space-y-4 max-w-[1600px] mx-auto">
        <div className="flex items-center justify-between gap-3">
          <Button variant="ghost" onClick={() => navigate('/admin/empresas')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar para Empresas
          </Button>
        </div>

        <div className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur pb-4 pt-2">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl font-bold text-foreground">{conta.nome}</h1>
                <Badge
                  className={`border text-xs font-medium px-2.5 py-0.5 rounded-full ${statusColor(
                    conta.statusGeral,
                  )}`}
                >
                  {statusLabel(conta.statusGeral)}
                </Badge>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                <span>ID da conta: {conta.id}</span>
                <span>·</span>
                <span>Plano atual: {conta.plano}</span>
                <span>·</span>
                <span>Status financeiro: {conta.statusFinanceiro === 'em_dia' ? 'Em dia' : 'Em risco'}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                className="border-amber-300 text-amber-800 bg-amber-50 hover:bg-amber-100"
                onClick={handleSuspender}
              >
                <PauseCircle className="w-4 h-4 mr-1.5" />
                Suspender conta
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-emerald-300 text-emerald-800 bg-emerald-50 hover:bg-emerald-100"
                onClick={handleReativar}
              >
                <PlayCircle className="w-4 h-4 mr-1.5" />
                Reativar conta
              </Button>
            </div>
          </div>

          <div className="mt-4">
            <Tabs value={abaAtiva} onValueChange={setAbaAtiva}>
              <TabsList>
                <TabsTrigger value="resumo">Resumo</TabsTrigger>
                <TabsTrigger value="financeiro">Financeiro</TabsTrigger>
                <TabsTrigger value="integracoes">Integrações</TabsTrigger>
                <TabsTrigger value="atividade">Atividade & Logs</TabsTrigger>
                <TabsTrigger value="acoes">Ações Administrativas</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        <div className="space-y-6">
          <Tabs value={abaAtiva} onValueChange={setAbaAtiva}>
            <TabsContent value="resumo" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Dados da empresa</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-muted-foreground">Nome</p>
                      <p className="text-foreground">{conta.nome}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-muted-foreground">CNPJ</p>
                      <p className="text-foreground">{conta.cnpj}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-muted-foreground">E-mail</p>
                      <p className="text-foreground">{conta.email}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-muted-foreground">Telefone</p>
                      <p className="text-foreground">{conta.telefone}</p>
                    </div>
                    <div className="space-y-1 md:col-span-2">
                      <p className="text-xs font-medium text-muted-foreground">Endereço</p>
                      <p className="text-foreground">{conta.endereco}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-muted-foreground">Responsável</p>
                      <p className="text-foreground">{conta.responsavel}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm text-muted-foreground">
                      Plano atual
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg font-semibold text-foreground">{conta.plano}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      MRR: {formatCurrency(conta.mrr)}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm text-muted-foreground">
                      Período de contrato
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-1 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span>
                        Início: <strong>{formatDate(conta.dataContratacao)}</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span>
                        Expira em: <strong>{formatDate(conta.dataExpiracao)}</strong>
                      </span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm text-muted-foreground">
                      Status financeiro & IA
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      {conta.statusFinanceiro === 'em_dia' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-amber-500" />
                      )}
                      <span>
                        Status financeiro:{' '}
                        <strong>
                          {conta.statusFinanceiro === 'em_dia' ? 'Em dia' : 'Em risco / inadimplente'}
                        </strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-primary" />
                      <span>
                        Uso de IA:{' '}
                        <strong>
                          {conta.usoIA === 'alto'
                            ? 'Alto'
                            : conta.usoIA === 'moderado'
                            ? 'Moderado'
                            : 'Baixo'}
                        </strong>
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Integrações ativas: {conta.integracoesAtivas} · instáveis:{' '}
                      {conta.integracoesInstaveis}
                    </p>
                  </CardContent>
                </Card>
              </div>

              {conta.alertas.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Alertas contextuais da conta
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {conta.alertas.map((alerta, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs"
                      >
                        <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5" />
                        <p className="text-amber-900">{alerta}</p>
                      </div>
                    ))}
                    <p className="text-[11px] text-muted-foreground mt-1">
                      Esses alertas são gerados automaticamente com base em uso, financeiro e integrações.
                    </p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="financeiro" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Financeiro da conta</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <p className="text-muted-foreground">
                    Visão financeira consolidada desta conta: recorrência, status geral e histórico
                    recente de pagamentos.
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border bg-muted/40 px-4 py-3">
                    <div className="space-y-0.5">
                      <p className="text-xs font-medium text-muted-foreground">
                        Resumo rápido
                      </p>
                      <p>
                        MRR atual:{' '}
                        <strong>{formatCurrency(conta.mrr)}</strong> · Status financeiro:{' '}
                        <strong>
                          {conta.statusFinanceiro === 'em_dia' ? 'Em dia' : 'Em risco / inadimplente'}
                        </strong>
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => navigate(`/admin/contas/${conta.id}/financeiro`)}
                    >
                      Abrir visão completa
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-medium text-muted-foreground">
                      Histórico recente de cobranças
                    </p>
                    <div className="overflow-hidden rounded-md border bg-background">
                      <table className="w-full text-xs md:text-sm">
                        <thead className="bg-muted/60">
                          <tr className="text-left">
                            <th className="px-3 py-2 font-medium">Data</th>
                            <th className="px-3 py-2 font-medium">Descrição</th>
                            <th className="px-3 py-2 font-medium">Valor</th>
                            <th className="px-3 py-2 font-medium">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-t">
                            <td className="px-3 py-2">{formatDate('2024-02-10')}</td>
                            <td className="px-3 py-2">Fatura mensal · fevereiro/24</td>
                            <td className="px-3 py-2">{formatCurrency(conta.mrr)}</td>
                            <td className="px-3 py-2">
                              <span className="inline-flex rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                                Pago
                              </span>
                            </td>
                          </tr>
                          <tr className="border-t">
                            <td className="px-3 py-2">{formatDate('2024-01-10')}</td>
                            <td className="px-3 py-2">Fatura mensal · janeiro/24</td>
                            <td className="px-3 py-2">{formatCurrency(conta.mrr)}</td>
                            <td className="px-3 py-2">
                              <span className="inline-flex rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                                Pago
                              </span>
                            </td>
                          </tr>
                          <tr className="border-t">
                            <td className="px-3 py-2">{formatDate('2023-12-10')}</td>
                            <td className="px-3 py-2">Fatura mensal · dezembro/23</td>
                            <td className="px-3 py-2">{formatCurrency(conta.mrr)}</td>
                            <td className="px-3 py-2">
                              <span className="inline-flex rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700">
                                Pago com atraso
                              </span>
                            </td>
                          </tr>
                          <tr className="border-t">
                            <td className="px-3 py-2">{formatDate('2023-11-10')}</td>
                            <td className="px-3 py-2">Fatura mensal · novembro/23</td>
                            <td className="px-3 py-2">{formatCurrency(conta.mrr)}</td>
                            <td className="px-3 py-2">
                              <span className="inline-flex rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-medium text-rose-700">
                                Em aberto
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                      Dados fictícios para simulação. Na versão real, esta lista virá do billing da conta.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="integracoes" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Integrações da conta</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <p className="text-muted-foreground">
                    Visão resumida dos canais e integrações conectados a esta conta. Ajuda a
                    entender rapidamente onde o cliente está operando e se existe algum ponto de
                    instabilidade.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div className="rounded-lg border bg-background px-3 py-3 flex items-start gap-3">
                      <div className="mt-0.5 rounded-full bg-emerald-50 p-1.5">
                        <MessageCircle className="w-4 h-4 text-emerald-600" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">WhatsApp</p>
                        <p className="text-muted-foreground">Status: Ativo · fila saudável</p>
                      </div>
                    </div>
                    <div className="rounded-lg border bg-background px-3 py-3 flex items-start gap-3">
                      <div className="mt-0.5 rounded-full bg-blue-50 p-1.5">
                        <Mail className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">E-mail transacional</p>
                        <p className="text-muted-foreground">Status: Estável · bounce baixo</p>
                      </div>
                    </div>
                    <div className="rounded-lg border bg-background px-3 py-3 flex items-start gap-3">
                      <div className="mt-0.5 rounded-full bg-purple-50 p-1.5">
                        <Webhook className="w-4 h-4 text-purple-600" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Webhooks</p>
                        <p className="text-muted-foreground">
                          Status: {conta.integracoesInstaveis > 0 ? 'Instável em alguns eventos' : 'OK'}
                        </p>
                      </div>
                    </div>
                    <div className="rounded-lg border bg-background px-3 py-3 flex items-start gap-3">
                      <div className="mt-0.5 rounded-full bg-pink-50 p-1.5">
                        <Instagram className="w-4 h-4 text-pink-600" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Instagram</p>
                        <p className="text-muted-foreground">Status: Conectado · leads recentes</p>
                      </div>
                    </div>
                    <div className="rounded-lg border bg-background px-3 py-3 flex items-start gap-3">
                      <div className="mt-0.5 rounded-full bg-sky-50 p-1.5">
                        <Globe2 className="w-4 h-4 text-sky-600" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Site / Google</p>
                        <p className="text-muted-foreground">Status: Eventos de conversão ativos</p>
                      </div>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => window.alert('Acesso detalhado de integrações (mock visão completa).')}
                  >
                    Abrir visão completa de integrações
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="atividade" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Atividade & Logs (Backoffice-07)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <p className="text-muted-foreground">
                    Timeline administrativa desta conta: quem fez o quê, quando, e qual o impacto.
                    Ideal para investigações rápidas quando o cliente liga com algum problema.
                  </p>
                  <div className="space-y-3 text-xs">
                    <div className="flex gap-3">
                      <div className="mt-0.5">
                        <span className="block h-full w-px bg-border" />
                      </div>
                      <div>
                        <p className="font-medium">Hoje · 10:14</p>
                        <p>Suspensão de integrações de teste removida pelo suporte N2.</p>
                        <p className="text-muted-foreground">
                          Origem: Backoffice-07 · Operador: admin@clium.com
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="mt-0.5">
                        <span className="block h-full w-px bg-border" />
                      </div>
                      <div>
                        <p className="font-medium">Ontem · 16:52</p>
                        <p>Alteração de plano de Growth para Scale confirmada.</p>
                        <p className="text-muted-foreground">
                          Origem: Fluxo automático de upgrade · Cobrança atualizada.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="mt-0.5">
                        <span className="block h-full w-px bg-border" />
                      </div>
                      <div>
                        <p className="font-medium">Há 3 dias · 11:30</p>
                        <p>Edição manual de dados de contato do responsável financeiro.</p>
                        <p className="text-muted-foreground">
                          Operador: suporte@clium.com
                        </p>
                      </div>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => window.alert('Acesso completo de logs (mock Backoffice-07).')}
                  >
                    Abrir Backoffice-07
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="acoes" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Ações Administrativas Críticas (Backoffice-08)</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <p className="text-muted-foreground">
                    Zona protegida para ações de alto impacto: reset de ambiente, limpeza de dados
                    de teste, revogação de acessos, forçar renovação de sessão, etc.
                  </p>
                  <div className="rounded-md border border-destructive/40 bg-destructive/5 px-4 py-3 text-xs text-destructive">
                    <p className="font-medium mb-1">Atenção</p>
                    <p>
                      Esta área é apenas representativa neste momento. Em produção, toda ação aqui
                      exigirá dupla confirmação, autenticação reforçada e registro completo em log.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-destructive text-destructive hover:bg-destructive/10"
                      onClick={() =>
                        window.alert('Mock: acionar rotina crítica (Backoffice-08 não implementado).')
                      }
                    >
                      Disparar rotina crítica
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </AdminLayout>
  );
}
