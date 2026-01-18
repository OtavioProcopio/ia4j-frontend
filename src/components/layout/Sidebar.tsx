import { NavLink } from 'react-router-dom';
import { Home, BookOpen, PlusCircle, Activity } from 'lucide-react';
import { useUIStore } from '@/store/uiStore';

interface NavItem {
  to: string;
  icon: React.ReactNode;
  label: string;
}

const navItems: NavItem[] = [
  { to: '/', icon: <Home className="w-5 h-5" />, label: 'Dashboard' },
  { to: '/courses', icon: <BookOpen className="w-5 h-5" />, label: 'Cursos' },
  { to: '/create', icon: <PlusCircle className="w-5 h-5" />, label: 'Criar Curso' },
  { to: '/monitoring', icon: <Activity className="w-5 h-5" />, label: 'Monitoramento' },
];

export const Sidebar = () => {
  const { isSidebarOpen, setSidebarOpen } = useUIStore();

  return (
    <>
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-30
          w-64 bg-white border-r border-gray-200
          transform transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <nav className="flex flex-col h-full pt-6 pb-4 px-4">
          <div className="flex-1 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-700 font-medium'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`
                }
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            ))}
          </div>

          <div className="pt-4 border-t border-gray-200">
            <div className="px-4 py-3 bg-gray-50 rounded-lg">
              <p className="text-xs font-medium text-gray-500 mb-1">Versão</p>
              <p className="text-sm font-semibold text-gray-900">1.0.0</p>
            </div>
          </div>
        </nav>
      </aside>
    </>
  );
};
