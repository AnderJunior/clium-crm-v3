import { MainLayout } from '@/components/layout/MainLayout';
import { Construction } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const pageNames: Record<string, string> = {
  '/inbox': 'Inbox',
  '/funil': 'Funil',
  '/fluxos': 'Fluxos',
  '/contatos': 'Contatos',
  '/atividades': 'Atividades',
  '/configuracoes': 'Configurações',
};

export default function PlaceholderPage() {
  const location = useLocation();
  const pageName = pageNames[location.pathname] || 'Página';

  return (
    <MainLayout>
      <div className="flex flex-col items-center justify-center min-h-[80vh] p-8">
        <div className="text-center space-y-4 animate-fade-in">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto">
            <Construction className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">{pageName}</h1>
          <p className="text-muted-foreground max-w-md">
            Esta seção está em desenvolvimento. Em breve você terá acesso a funcionalidades 
            completas de gestão e automação.
          </p>
          <div className="pt-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-secondary-foreground text-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Em desenvolvimento
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
