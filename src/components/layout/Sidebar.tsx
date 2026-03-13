import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Inbox,
  GitBranch,
  Workflow,
  Users,
  CalendarCheck,
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { CliumLogo } from '@/components/CliumLogo';
import { useSidebar } from '@/contexts/SidebarContext';

const navigation = [
  { name: 'Painel', href: '/', icon: LayoutDashboard },
  { name: 'Inbox', href: '/inbox', icon: Inbox },
  { name: 'Funil', href: '/funil', icon: GitBranch },
  { name: 'Fluxos', href: '/fluxos', icon: Workflow },
  { name: 'Contatos', href: '/contatos', icon: Users },
  { name: 'Atividades', href: '/atividades', icon: CalendarCheck },
  { name: 'Configurações', href: '/configuracoes', icon: Settings },
];

export function Sidebar() {
  const { collapsed, setCollapsed } = useSidebar();
  const location = useLocation();

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 h-screen bg-sidebar border-r border-sidebar-border transition-all duration-300 flex flex-col',
        collapsed ? 'w-[72px]' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-sidebar-border">
        <div className="flex items-center gap-2">
          <CliumLogo size={32} />
          {!collapsed && (
            <span className="text-xl font-bold text-sidebar-accent-foreground">Clium</span>
          )}
        </div>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg hover:bg-sidebar-accent transition-colors"
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4 text-sidebar-foreground hover:text-sidebar-primary" />
          ) : (
            <ChevronLeft className="w-4 h-4 text-sidebar-foreground hover:text-sidebar-primary" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={cn(
                'nav-item group',
                isActive && 'active'
              )}
            >
              <item.icon className={cn('w-5 h-5 flex-shrink-0', isActive ? 'text-sidebar-primary' : 'text-sidebar-foreground group-hover:text-sidebar-primary')} />
              {!collapsed && <span>{item.name}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* AI Button */}
      <div className="p-3 border-t border-sidebar-border">
        <button
          className={cn(
            'w-full ai-button flex items-center justify-center gap-2',
            collapsed && 'px-3'
          )}
        >
          <Sparkles className="w-5 h-5" />
          {!collapsed && <span>Análise com IA</span>}
        </button>
      </div>
    </aside>
  );
}
