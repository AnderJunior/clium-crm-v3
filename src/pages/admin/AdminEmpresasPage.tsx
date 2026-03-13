import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

type EmpresaStatus = 'ativa' | 'em_risco' | 'churn' | 'trial';
type EmpresaPlano = 'starter' | 'growth' | 'scale' | 'enterprise';

interface Empresa {
  id: string;
  nome: string;
  cnpj: string;
  plano: EmpresaPlano;
  status: EmpresaStatus;
  mrr: number;
  contatosAtivos: number;
  dominios: string[];
  criadaEm: string;
  cidade: string;
  uf: string;
}

const EMPRESAS: Empresa[] = [
  {
    id: 'clium-001',
    nome: 'Horizonte Construtora LTDA',
    cnpj: '12.345.678/0001-90',
    plano: 'scale',
    status: 'ativa',
    mrr: 8200,
    contatosAtivos: 38,
    dominios: ['horizonteconstrutora.com.br'],
    criadaEm: '2024-01-10',
    cidade: 'São Paulo',
    uf: 'SP',
  },
  {
    id: 'clium-002',
    nome: 'Hotel Beira Mar',
    cnpj: '98.765.432/0001-10',
    plano: 'growth',
    status: 'em_risco',
    mrr: 5600,
    contatosAtivos: 24,
    dominios: ['hotelbeiramar.com.br'],
    criadaEm: '2023-11-05',
    cidade: 'Fortaleza',
    uf: 'CE',
  },
  {
    id: 'clium-003',
    nome: 'Ferreira Engenharia',
    cnpj: '45.678.910/0001-55',
    plano: 'enterprise',
    status: 'ativa',
    mrr: 15200,
    contatosAtivos: 61,
    dominios: ['ferreiraengenharia.com'],
    criadaEm: '2023-09-18',
    cidade: 'Rio de Janeiro',
    uf: 'RJ',
  },
  {
    id: 'clium-004',
    nome: 'Lima Construções',
    cnpj: '21.987.654/0001-22',
    plano: 'growth',
    status: 'trial',
    mrr: 2300,
    contatosAtivos: 12,
    dominios: ['limaconstrutores.com.br'],
    criadaEm: '2024-02-01',
    cidade: 'Campinas',
    uf: 'SP',
  },
  {
    id: 'clium-005',
    nome: 'Centro Esportivo Olímpico',
    cnpj: '33.222.111/0001-01',
    plano: 'scale',
    status: 'em_risco',
    mrr: 9100,
    contatosAtivos: 29,
    dominios: ['ceolimpico.com.br'],
    criadaEm: '2023-07-22',
    cidade: 'Curitiba',
    uf: 'PR',
  },
  {
    id: 'clium-006',
    nome: 'Residencial Jardim Azul',
    cnpj: '77.888.999/0001-44',
    plano: 'starter',
    status: 'churn',
    mrr: 0,
    contatosAtivos: 0,
    dominios: ['jardimazulcondominio.com.br'],
    criadaEm: '2023-01-15',
    cidade: 'Belo Horizonte',
    uf: 'MG',
  },
];

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

const formatDate = (value: string) =>
  new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(
    new Date(value),
  );

const statusLabel: Record<EmpresaStatus, string> = {
  ativa: 'Ativa',
  em_risco: 'Em risco',
  churn: 'Churn',
  trial: 'Trial',
};

const planoLabel: Record<EmpresaPlano, string> = {
  starter: 'Starter',
  growth: 'Growth',
  scale: 'Scale',
  enterprise: 'Enterprise',
};

export default function AdminEmpresasPage() {
  const [statusFiltro, setStatusFiltro] = useState<'todos' | EmpresaStatus>('todos');
  const [planoFiltro, setPlanoFiltro] = useState<'todos' | EmpresaPlano>('todos');
  const navigate = useNavigate();

  const empresasFiltradas = useMemo(
    () =>
      EMPRESAS.filter((empresa) => {
        const matchStatus = statusFiltro === 'todos' || empresa.status === statusFiltro;
        const matchPlano = planoFiltro === 'todos' || empresa.plano === planoFiltro;
        return matchStatus && matchPlano;
      }),
    [statusFiltro, planoFiltro],
  );

  const totalMRR = useMemo(
    () => empresasFiltradas.reduce((acc, empresa) => acc + empresa.mrr, 0),
    [empresasFiltradas],
  );

  const empresasAtivas = useMemo(
    () => empresasFiltradas.filter((e) => e.status === 'ativa').length,
    [empresasFiltradas],
  );

  const empresasRisco = useMemo(
    () => empresasFiltradas.filter((e) => e.status === 'em_risco').length,
    [empresasFiltradas],
  );

  return (
    <AdminLayout>
      <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold text-foreground">Empresas</h1>
          <p className="text-muted-foreground max-w-2xl">
            Visão consolidada dos tenants do Clium. Aqui você acompanha empresas clientes,
            saúde dos contratos e potencial de receita recorrente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Empresas ativas no filtro
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold text-foreground">{empresasAtivas}</p>
              <p className="text-xs text-muted-foreground mt-1">
                De {empresasFiltradas.length} empresas listadas.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Empresas em risco
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold text-destructive">{empresasRisco}</p>
              <p className="text-xs text-muted-foreground mt-1">
                Contas com atenção especial (inadimplência, baixo uso, etc.).
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                MRR estimado (empresas filtradas)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold text-foreground">
                {formatCurrency(totalMRR)}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Considera apenas contratos ativos e trial.
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle>Lista de empresas</CardTitle>
              <p className="text-sm text-muted-foreground">
                Empresas fictícias utilizadas para testes e validação do backoffice.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Select
                value={statusFiltro}
                onValueChange={(value: EmpresaStatus | 'todos') => setStatusFiltro(value)}
              >
                <SelectTrigger className="w-[180px] bg-white h-9 rounded-lg">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos os status</SelectItem>
                  <SelectItem value="ativa">Ativas</SelectItem>
                  <SelectItem value="em_risco">Em risco</SelectItem>
                  <SelectItem value="trial">Trial</SelectItem>
                  <SelectItem value="churn">Churn</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={planoFiltro}
                onValueChange={(value: EmpresaPlano | 'todos') => setPlanoFiltro(value)}
              >
                <SelectTrigger className="w-[180px] bg-white h-9 rounded-lg">
                  <SelectValue placeholder="Plano" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos os planos</SelectItem>
                  <SelectItem value="starter">Starter</SelectItem>
                  <SelectItem value="growth">Growth</SelectItem>
                  <SelectItem value="scale">Scale</SelectItem>
                  <SelectItem value="enterprise">Enterprise</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>

          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[260px]">Empresa</TableHead>
                  <TableHead>Plano</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">MRR</TableHead>
                  <TableHead>Contatos ativos</TableHead>
                  <TableHead>Criada em</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {empresasFiltradas.map((empresa) => (
                  <TableRow
                    key={empresa.id}
                    className="cursor-pointer"
                    onClick={() => navigate(`/admin/contas/${empresa.id}`)}
                  >
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium text-foreground">
                          {empresa.nome}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          ID: {empresa.id}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{planoLabel[empresa.plano]}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          empresa.status === 'ativa'
                            ? 'default'
                            : empresa.status === 'em_risco'
                            ? 'destructive'
                            : empresa.status === 'trial'
                            ? 'secondary'
                            : 'outline'
                        }
                      >
                        {statusLabel[empresa.status]}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {formatCurrency(empresa.mrr)}
                    </TableCell>
                    <TableCell>{empresa.contatosAtivos}</TableCell>
                    <TableCell className="text-xs md:text-sm">
                      {formatDate(empresa.criadaEm)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {empresasFiltradas.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-8">
                Nenhuma empresa encontrada com os filtros aplicados.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}

