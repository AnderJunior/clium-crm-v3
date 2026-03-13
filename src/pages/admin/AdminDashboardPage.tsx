import { useAuth } from '@/contexts/AuthContext';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminDashboardPage() {
  const { user } = useAuth();

  return (
    <AdminLayout>
      <div className="p-6 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Bem-vindo ao painel administrativo do Clium.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Empresas</CardTitle>
            </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
              Espaço para monitorar tenants, status e saude operacional.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Financeiro</CardTitle>
            </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
              Espaço para MRR, faturas, cobrancas e projecoes financeiras.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Acesso Master</CardTitle>
            </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
              Usuário autenticado: {user?.email ?? 'Não identificado'}.
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
