import { ReactNode } from 'react';
import { AdminSidebar } from './AdminSidebar';
import { useSidebar } from '@/contexts/SidebarContext';
import { cn } from '@/lib/utils';

interface AdminLayoutProps {
  children: ReactNode;
  hidePadding?: boolean;
}

export function AdminLayout({ children, hidePadding = false }: AdminLayoutProps) {
  const { collapsed } = useSidebar();

  return (
    <div className={cn('min-h-screen bg-background', hidePadding && 'h-screen overflow-hidden')}>
      <AdminSidebar />
      <main
        className={cn(
          'transition-all duration-300',
          collapsed ? 'pl-[72px]' : 'pl-64',
          hidePadding && 'h-screen'
        )}
      >
        <div className={cn('min-h-screen', hidePadding && 'h-full overflow-hidden')}>
          {children}
        </div>
      </main>
    </div>
  );
}
