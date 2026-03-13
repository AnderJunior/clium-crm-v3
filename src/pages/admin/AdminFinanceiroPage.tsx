import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  TrendingUp,
  AlertTriangle,
  AlertCircle,
  Users,
  CreditCard,
  ExternalLink,
  Wallet,
} from 'lucide-react';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  kpisFinanceiros,
  contasInadimplentes,
  contasEmRisco,
  cobrancasVencidasHoje,
  cobrancasVencendo,
  alertasFinanceiros,
  clientesInadimplencia,
  clientesFalhaPagamento,
  clientesChurn,
  planosOptions,
  statusOptions,
  periodosOptions,
  type ContaFinanceira,
  type Cobranca,
  type ClienteAlerta,
} from '@/data/mockFinancialData';

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

// KPI Card
function KPICard({
  title,
  value,
  subValue,
  change,
  icon: Icon,
  iconColor = 'text-primary',
  iconBg = 'bg-primary/10',
}: {
  title: string;
  value: string | number;
  subValue?: string;
  change?: number;
  icon: React.ElementType;
  iconColor?: string;
  iconBg?: string;
}) {
  const isPositive = change !== undefined && change > 0;
  const isNegative = change !== undefined && change < 0;

  return (
    <div className="rounded-lg border bg-card p-4 animate-fade-in">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">{title}</p>
          <div className="flex flex-col gap-0.5">
            <span className="text-3xl font-bold text-foreground">{value}</span>
            {subValue && (
              <span className="text-xs text-muted-foreground">{subValue}</span>
            )}
          </div>
          {change !== undefined && (
            <span
              className={`text-xs font-medium ${
                isPositive ? 'text-destructive' : isNegative ? 'text-success' : 'text-muted-foreground'
              }`}
            >
              {isPositive && '+'}
              {change}% vs período anterior
            </span>
          )}
        </div>
        <div className={`p-2.5 rounded-lg ${iconBg}`}>
          <Icon className={`w-5 h-5 ${iconColor}`} />
        </div>
      </div>
    </div>
  );
}

// Popup de clientes por tipo de alerta
function getClientesPorAlerta(tipo: string): ClienteAlerta[] {
  switch (tipo) {
    case 'inadimplencia':
      return clientesInadimplencia;
    case 'falha_pagamento':
      return clientesFalhaPagamento;
    case 'churn':
      return clientesChurn;
    default:
      return [];
  }
}

// Lista de contas com links de navegação
function ListaContas({
  titulo,
  contas,
  emptyMessage,
}: {
  titulo: string;
  contas: ContaFinanceira[];
  emptyMessage: string;
}) {
  return (
    <Card className="bg-white shadow-sm overflow-hidden">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">{titulo}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        {contas.length === 0 ? (
          <p className="text-sm text-muted-foreground py-8 text-center">{emptyMessage}</p>
        ) : (
          <div className="max-h-[280px] overflow-y-auto">
            {contas.map((conta, index) => (
              <div
                key={conta.id}
                className={`flex items-center gap-4 py-3 px-3 rounded-lg hover:bg-muted/50 transition-colors ${
                  index > 0 ? 'border-t border-border/50' : ''
                }`}
              >
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-sm">{conta.nome}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {formatCurrency(conta.valorMensal)}/mês
                    {conta.diasAtraso !== undefined && (
                      <span className="text-destructive ml-1 font-medium">
                        · {conta.diasAtraso}d atraso
                      </span>
                    )}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 rounded-lg text-foreground transition-all duration-200 hover:bg-muted/80 hover:!text-foreground hover:scale-110"
                    asChild
                  >
                    <Link to={`/admin/contas/${conta.id}`} title="Ver conta">
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 rounded-lg text-foreground transition-all duration-200 hover:bg-muted/80 hover:!text-foreground hover:scale-110"
                    asChild
                  >
                    <Link
                      to={`/admin/contas/${conta.id}/financeiro`}
                      title="Financeiro da conta"
                    >
                      <Wallet className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Lista de cobranças
function ListaCobrancas({
  titulo,
  cobrancas,
  emptyMessage,
}: {
  titulo: string;
  cobrancas: Cobranca[];
  emptyMessage: string;
}) {
  return (
    <Card className="bg-white shadow-sm overflow-hidden">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">{titulo}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        {cobrancas.length === 0 ? (
          <p className="text-sm text-muted-foreground py-8 text-center">{emptyMessage}</p>
        ) : (
          <div className="max-h-[280px] overflow-y-auto">
            {cobrancas.map((cob, index) => (
              <div
                key={cob.id}
                className={`flex items-center gap-4 py-3 px-3 rounded-lg hover:bg-muted/50 transition-colors ${
                  index > 0 ? 'border-t border-border/50' : ''
                }`}
              >
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-sm">{cob.contaNome}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {formatCurrency(cob.valor)}
                    {cob.diasAtraso !== undefined && cob.diasAtraso > 0 && (
                      <span className="text-destructive ml-1 font-medium">
                        · {cob.diasAtraso}d atraso
                      </span>
                    )}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 rounded-lg text-foreground transition-all duration-200 hover:bg-muted/80 hover:!text-foreground hover:scale-110"
                    asChild
                  >
                    <Link to={`/admin/contas/${cob.contaId}`} title="Ver conta">
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 rounded-lg text-foreground transition-all duration-200 hover:bg-muted/80 hover:!text-foreground hover:scale-110"
                    asChild
                  >
                    <Link
                      to={`/admin/contas/${cob.contaId}/financeiro`}
                      title="Financeiro da conta"
                    >
                      <Wallet className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function filterContas(
  contas: ContaFinanceira[],
  statusFiltro: string,
  planoFiltro: string
): ContaFinanceira[] {
  return contas.filter((c) => {
    const matchStatus =
      statusFiltro === 'todos' || c.status === statusFiltro;
    const matchPlano =
      planoFiltro === 'todos' || c.plano === planoFiltro;
    return matchStatus && matchPlano;
  });
}

export default function AdminFinanceiroPage() {
  const [periodo, setPeriodo] = useState('30');
  const [statusFiltro, setStatusFiltro] = useState<string>('todos');
  const [planoFiltro, setPlanoFiltro] = useState<string>('todos');

  const contasInadimplentesFiltradas = filterContas(
    contasInadimplentes,
    statusFiltro,
    planoFiltro
  );
  const contasEmRiscoFiltradas = filterContas(
    contasEmRisco,
    statusFiltro,
    planoFiltro
  );

  return (
    <AdminLayout>
      <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Financeiro Global
          </h1>
          <p className="text-muted-foreground mt-1">
            Visão consolidada da plataforma. Monitorar saúde financeira,
            inadimplência e orientar decisões. Sem foco em contas individuais.
          </p>
        </div>

        {/* Filtros */}
        <div className="flex flex-wrap gap-4 items-center">
          <Select value={periodo} onValueChange={setPeriodo}>
            <SelectTrigger className="w-[200px] min-w-[200px] bg-white rounded-lg h-10">
              <SelectValue placeholder="Período" />
            </SelectTrigger>
            <SelectContent>
              {periodosOptions.map((p) => (
                <SelectItem key={p.value} value={p.value}>
                  {p.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={statusFiltro} onValueChange={setStatusFiltro}>
            <SelectTrigger className="w-[200px] min-w-[200px] bg-white rounded-lg h-10">
              <SelectValue placeholder="Status financeiro" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos os status</SelectItem>
              {statusOptions.map((s) => (
                <SelectItem key={s.value} value={s.value}>
                  {s.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={planoFiltro} onValueChange={setPlanoFiltro}>
            <SelectTrigger className="w-[200px] min-w-[200px] bg-white rounded-lg h-10">
              <SelectValue placeholder="Plano" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos os planos</SelectItem>
              {planosOptions.map((p) => (
                <SelectItem key={p.value} value={p.value}>
                  {p.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* KPIs */}
        <div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <KPICard
              title="MRR atual"
              value={formatCurrency(kpisFinanceiros.mrrAtual)}
              change={kpisFinanceiros.mrrVariacao}
              icon={DollarSign}
              iconColor="text-success"
              iconBg="bg-success/10"
            />
            <KPICard
              title={`Receita prevista (${kpisFinanceiros.receitaPrevistaDias}d)`}
              value={formatCurrency(kpisFinanceiros.receitaPrevista)}
              icon={TrendingUp}
              iconColor="text-chart-blue"
              iconBg="bg-primary/10"
            />
            <KPICard
              title="Contas inadimplentes"
              value={kpisFinanceiros.contasInadimplentes}
              change={kpisFinanceiros.contasInadimplentesVariacao}
              icon={AlertTriangle}
              iconColor="text-destructive"
              iconBg="bg-destructive/10"
            />
            <KPICard
              title="Contas em risco"
              value={kpisFinanceiros.contasEmRisco}
              change={kpisFinanceiros.contasEmRiscoVariacao}
              icon={AlertCircle}
              iconColor="text-warning"
              iconBg="bg-warning/10"
            />
            <KPICard
              title={`Churn financeiro (${kpisFinanceiros.churnPeriodo.trim()})`}
              value={kpisFinanceiros.churnFinanceiro}
              subValue={kpisFinanceiros.churnVariacao + '% vs média'}
              icon={Users}
              iconColor="text-muted-foreground"
              iconBg="bg-muted"
            />
            <KPICard
              title={`Falhas de cobrança (${kpisFinanceiros.falhasPeriodo})`}
              value={kpisFinanceiros.falhasCobranca}
              icon={CreditCard}
              iconColor="text-destructive"
              iconBg="bg-destructive/10"
            />
          </div>
        </div>

        {/* Alertas financeiros */}
        {alertasFinanceiros.length > 0 && (
          <div>
            <h2 className="text-sm font-medium text-muted-foreground mb-3">
              Alertas financeiros globais
            </h2>
            <div className="space-y-3">
              {alertasFinanceiros.map((alerta) => {
                const clientes = getClientesPorAlerta(alerta.tipo);
                return (
                  <Alert
                    key={alerta.id}
                    variant={alerta.severidade === 'alta' ? 'destructive' : 'default'}
                    className="bg-white flex items-center justify-between gap-4"
                  >
                    <div className="flex flex-1 min-w-0 gap-3 items-start">
                      <div className="shrink-0 pt-0.5">
                        <AlertTriangle className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <AlertTitle>{alerta.titulo}</AlertTitle>
                        <AlertDescription>
                          {alerta.descricao}
                          {alerta.periodo && (
                            <span className="text-muted-foreground ml-1">
                              ({alerta.periodo})
                            </span>
                          )}
                        </AlertDescription>
                      </div>
                    </div>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className={`shrink-0 self-center rounded-lg transition-all duration-200 hover:scale-110 ${
                            alerta.severidade === 'alta'
                              ? 'text-destructive hover:text-destructive hover:bg-destructive/10'
                              : 'hover:bg-muted/80'
                          }`}
                        >
                          <ExternalLink className="h-5 w-5" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md bg-white">
                        <DialogHeader>
                          <DialogTitle>Clientes — {alerta.titulo}</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-2 max-h-[300px] overflow-y-auto">
                          {clientes.map((cliente) => (
                            <div
                              key={cliente.id}
                              className="flex flex-col gap-0.5 p-3 rounded-lg border bg-muted/30"
                            >
                              <p className="font-medium text-sm">{cliente.nome}</p>
                              <p className="text-xs text-muted-foreground">{cliente.email}</p>
                              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                                <span>Plano: {cliente.plano}</span>
                                {cliente.valor && (
                                  <span>{formatCurrency(cliente.valor)}/mês</span>
                                )}
                              </div>
                              {cliente.detalhe && (
                                <p className="text-xs text-destructive mt-0.5">{cliente.detalhe}</p>
                              )}
                            </div>
                          ))}
                        </div>
                      </DialogContent>
                    </Dialog>
                  </Alert>
                );
              })}
            </div>
          </div>
        )}

        {/* Listas agregadas */}
        <div>
          <h2 className="text-sm font-medium text-muted-foreground mb-3">
            Listas financeiras agregadas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ListaContas
              titulo="Contas inadimplentes"
              contas={contasInadimplentesFiltradas}
              emptyMessage="Nenhuma conta inadimplente."
            />
            <ListaContas
              titulo="Contas em risco financeiro"
              contas={contasEmRiscoFiltradas}
              emptyMessage="Nenhuma conta em risco."
            />
            <ListaCobrancas
              titulo="Cobranças vencidas hoje"
              cobrancas={cobrancasVencidasHoje}
              emptyMessage="Nenhuma cobrança vencida hoje."
            />
            <ListaCobrancas
              titulo={`Cobranças vencendo em ${kpisFinanceiros.receitaPrevistaDias} dias`}
              cobrancas={cobrancasVencendo}
              emptyMessage="Nenhuma cobrança vencendo no período."
            />
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
