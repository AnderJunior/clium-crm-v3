/**
 * Dados fictícios para Financeiro Global (Admin)
 * Valores agregados - orientado à leitura e decisão
 */

export type StatusFinanceiro = 'inadimplente' | 'em_risco' | 'em_dia' | 'suspenso';

export type PlanoTipo = 'starter' | 'professional' | 'enterprise';

export interface ContaFinanceira {
  id: string;
  nome: string;
  email: string;
  plano: PlanoTipo;
  valorMensal: number;
  diasAtraso?: number;
  status: StatusFinanceiro;
  valorEmAberto?: number;
  dataProximaCobranca?: string;
}

export interface Cobranca {
  id: string;
  contaId: string;
  contaNome: string;
  valor: number;
  vencimento: string;
  status: 'vencida' | 'vencendo' | 'paga';
  diasAtraso?: number;
}

export interface AlertaFinanceiro {
  id: string;
  tipo: 'inadimplencia' | 'falha_pagamento' | 'churn';
  severidade: 'alta' | 'media';
  titulo: string;
  descricao: string;
  quantidade?: number;
  variacao?: number;
  periodo?: string;
  dataAlerta: string;
}

// KPIs Globais
export const kpisFinanceiros = {
  mrrAtual: 84750,
  mrrVariacao: 4.2,
  receitaPrevista: 28420,
  receitaPrevistaDias: 15,
  contasInadimplentes: 12,
  contasInadimplentesVariacao: 2,
  contasEmRisco: 8,
  contasEmRiscoVariacao: -1,
  churnFinanceiro: 3,
  churnPeriodo: ' últimos 30 dias',
  churnVariacao: 0.5,
  falhasCobranca: 7,
  falhasPeriodo: 'últimos 7 dias',
};

// Contas inadimplentes
export const contasInadimplentes: ContaFinanceira[] = [
  { id: 'acc-001', nome: 'TechCorp Ltda', email: 'financeiro@techcorp.com', plano: 'enterprise', valorMensal: 2490, diasAtraso: 23, status: 'inadimplente', valorEmAberto: 2490 },
  { id: 'acc-002', nome: 'Startup Inovadora', email: 'contato@startupinovadora.io', plano: 'professional', valorMensal: 490, diasAtraso: 15, status: 'inadimplente', valorEmAberto: 490 },
  { id: 'acc-003', nome: 'Agência Digital Pro', email: 'admin@agenciapro.com.br', plano: 'professional', valorMensal: 490, diasAtraso: 8, status: 'inadimplente', valorEmAberto: 490 },
  { id: 'acc-004', nome: 'Consultoria Alpha', email: 'cobranca@consultoriaalpha.com', plano: 'starter', valorMensal: 99, diasAtraso: 31, status: 'inadimplente', valorEmAberto: 198 },
  { id: 'acc-005', nome: 'E-commerce Brasil', email: 'financeiro@ecommercebr.com', plano: 'enterprise', valorMensal: 1990, diasAtraso: 5, status: 'inadimplente', valorEmAberto: 1990 },
];

// Contas em risco financeiro
export const contasEmRisco: ContaFinanceira[] = [
  { id: 'acc-006', nome: 'Marketing Plus', email: 'admin@marketingplus.com.br', plano: 'professional', valorMensal: 490, status: 'em_risco', dataProximaCobranca: '2025-02-25' },
  { id: 'acc-007', nome: 'Studio Criativo', email: 'contato@studiocriativo.art', plano: 'starter', valorMensal: 99, status: 'em_risco', dataProximaCobranca: '2025-02-22' },
  { id: 'acc-008', nome: 'Distribuidora Norte', email: 'financeiro@distnorte.com', plano: 'enterprise', valorMensal: 3490, status: 'em_risco', dataProximaCobranca: '2025-02-28' },
  { id: 'acc-009', nome: 'Escritório Jurídico Silva', email: 'cobranca@escrsilva.adv.br', plano: 'professional', valorMensal: 490, status: 'em_risco', dataProximaCobranca: '2025-02-24' },
];

// Cobranças vencidas hoje
export const cobrancasVencidasHoje: Cobranca[] = [
  { id: 'inv-101', contaId: 'acc-010', contaNome: 'Empresa Beta', valor: 490, vencimento: '2025-02-20', status: 'vencida', diasAtraso: 0 },
  { id: 'inv-102', contaId: 'acc-011', contaNome: 'Serviços Gamma', valor: 99, vencimento: '2025-02-20', status: 'vencida', diasAtraso: 0 },
  { id: 'inv-103', contaId: 'acc-012', contaNome: 'Indústria Delta', valor: 2490, vencimento: '2025-02-20', status: 'vencida', diasAtraso: 0 },
];

// Cobranças vencendo em X dias (15 dias)
export const cobrancasVencendo: Cobranca[] = [
  { id: 'inv-201', contaId: 'acc-013', contaNome: 'Logística Express', valor: 1990, vencimento: '2025-02-28', status: 'vencendo' },
  { id: 'inv-202', contaId: 'acc-014', contaNome: 'Educação Online', valor: 490, vencimento: '2025-03-02', status: 'vencendo' },
  { id: 'inv-203', contaId: 'acc-015', contaNome: 'Clínica Saúde+', valor: 490, vencimento: '2025-03-01', status: 'vencendo' },
  { id: 'inv-204', contaId: 'acc-016', contaNome: 'Transportes Rápidos', valor: 99, vencimento: '2025-02-25', status: 'vencendo' },
  { id: 'inv-205', contaId: 'acc-017', contaNome: 'Food Tech', valor: 2490, vencimento: '2025-03-05', status: 'vencendo' },
];

// Alertas financeiros globais
export const alertasFinanceiros: AlertaFinanceiro[] = [
  {
    id: 'alt-001',
    tipo: 'inadimplencia',
    severidade: 'alta',
    titulo: 'Aumento anormal de inadimplência',
    descricao: 'Inadimplência subiu 23% em relação à média do trimestre. 12 contas com pagamento atrasado.',
    quantidade: 12,
    variacao: 23,
    periodo: 'últimos 30 dias',
    dataAlerta: '2025-02-20',
  },
  {
    id: 'alt-002',
    tipo: 'falha_pagamento',
    severidade: 'media',
    titulo: 'Falha recorrente em meio de pagamento',
    descricao: '7 falhas de cobrança nos últimos 7 dias. Verificar integração com gateway de pagamento.',
    quantidade: 7,
    periodo: 'últimos 7 dias',
    dataAlerta: '2025-02-20',
  },
  {
    id: 'alt-003',
    tipo: 'churn',
    severidade: 'media',
    titulo: 'Pico de churn em período curto',
    descricao: '3 cancelamentos nos últimos 30 dias. Taxa 0.5% acima da média histórica.',
    quantidade: 3,
    variacao: 0.5,
    periodo: 'últimos 30 dias',
    dataAlerta: '2025-02-19',
  },
];

// Clientes fictícios por alerta (para popup)
export interface ClienteAlerta {
  id: string;
  nome: string;
  email: string;
  plano: string;
  valor?: number;
  detalhe?: string;
}

// Clientes do alerta de inadimplência
export const clientesInadimplencia: ClienteAlerta[] = [
  { id: '1', nome: 'TechCorp Ltda', email: 'financeiro@techcorp.com', plano: 'Enterprise', valor: 2490, detalhe: '23 dias em atraso' },
  { id: '2', nome: 'Startup Inovadora', email: 'contato@startupinovadora.io', plano: 'Professional', valor: 490, detalhe: '15 dias em atraso' },
  { id: '3', nome: 'Agência Digital Pro', email: 'admin@agenciapro.com.br', plano: 'Professional', valor: 490, detalhe: '8 dias em atraso' },
];

// Clientes do alerta de falha de pagamento
export const clientesFalhaPagamento: ClienteAlerta[] = [
  { id: '1', nome: 'Consultoria Alpha', email: 'cobranca@consultoriaalpha.com', plano: 'Starter', detalhe: 'Cartão recusado - 02/02' },
  { id: '2', nome: 'Marketing Plus', email: 'admin@marketingplus.com.br', plano: 'Professional', detalhe: 'Boleto sem confirmação - 05/02' },
  { id: '3', nome: 'Studio Criativo', email: 'contato@studiocriativo.art', plano: 'Starter', detalhe: 'Saldo insuficiente - 18/02' },
];

// Clientes do alerta de churn
export const clientesChurn: ClienteAlerta[] = [
  { id: '1', nome: 'E-commerce Brasil', email: 'financeiro@ecommercebr.com', plano: 'Enterprise', detalhe: 'Cancelamento em 15/02' },
  { id: '2', nome: 'Distribuidora Norte', email: 'financeiro@distnorte.com', plano: 'Enterprise', detalhe: 'Cancelamento em 12/02' },
  { id: '3', nome: 'Educação Online', email: 'admin@educacaoonline.com.br', plano: 'Professional', detalhe: 'Cancelamento em 10/02' },
];

// Opções para filtros
export const planosOptions: { value: PlanoTipo; label: string }[] = [
  { value: 'starter', label: 'Starter' },
  { value: 'professional', label: 'Professional' },
  { value: 'enterprise', label: 'Enterprise' },
];

export const statusOptions: { value: StatusFinanceiro; label: string }[] = [
  { value: 'inadimplente', label: 'Inadimplente' },
  { value: 'em_risco', label: 'Em risco' },
  { value: 'em_dia', label: 'Em dia' },
  { value: 'suspenso', label: 'Suspenso' },
];

export const periodosOptions = [
  { value: '7', label: 'Últimos 7 dias' },
  { value: '15', label: 'Últimos 15 dias' },
  { value: '30', label: 'Últimos 30 dias' },
  { value: '90', label: 'Últimos 90 dias' },
];
