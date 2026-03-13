import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { useSidebar } from '@/contexts/SidebarContext';
import { cn } from '@/lib/utils';

interface MainLayoutProps {
  children: ReactNode;
  hidePadding?: boolean;
}

export function MainLayout({ children, hidePadding = false }: MainLayoutProps) {
  const { collapsed } = useSidebar();

  return (
    <div className={cn("min-h-screen bg-background", hidePadding && "h-screen overflow-hidden")}>
      <Sidebar />
      <main className={cn(
        'transition-all duration-300',
        collapsed ? 'pl-[72px]' : 'pl-64',
        hidePadding && 'h-screen'
      )}>
        <div className={cn("min-h-screen", hidePadding && "h-full overflow-hidden")}>
          {children}
        </div>
      </main>
    </div>
  );
}
