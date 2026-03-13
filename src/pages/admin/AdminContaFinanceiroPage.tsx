import { useParams, useNavigate } from 'react-router-dom';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

/**
 * Backoffice-05: Financeiro da conta (placeholder)
 * Navegação direta desde o Financeiro Global
 */
export default function AdminContaFinanceiroPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <AdminLayout>
      <div className="p-6 lg:p-8 max-w-[1600px] mx-auto">
        <Button variant="ghost" onClick={() => navigate('/admin/financeiro')} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar ao Financeiro
        </Button>
        <div className="rounded-lg border border-dashed border-muted-foreground/25 p-12 text-center">
          <h2 className="text-lg font-semibold text-foreground mb-2">Financeiro da conta #{id}</h2>
          <p className="text-muted-foreground text-sm">
            Tela de financeiro da conta (Backoffice-05) — em desenvolvimento. Aqui serão realizadas ações operacionais.
          </p>
        </div>
      </div>
    </AdminLayout>
  );
}
