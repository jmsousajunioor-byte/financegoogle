import React from 'react';
import { 
  LayoutDashboard, BarChart3, Wallet, CreditCard, Target, PiggyBank, 
  BookOpen, Calculator, Settings, X, Bot 
} from 'lucide-react';

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  route: string;
}

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/transactions', label: 'Transações', icon: BarChart3 },
  { href: '/accounts', label: 'Contas', icon: Wallet },
  { href: '/cards', label: 'Cartões', icon: CreditCard },
  { href: '/budgets', label: 'Planejamento', icon: Target },
  { href: '/goals', label: 'Objetivos', icon: PiggyBank },
  { href: '/reports', label: 'Relatórios', icon: BookOpen },
  { href: '/calculators', label: 'Calculadoras', icon: Calculator },
  { href: '/settings', label: 'Configurações', icon: Settings },
];

const NavLink: React.FC<{ href: string; label: string; icon: React.ElementType; route: string; }> = ({ href, label, icon: Icon, route }) => {
  const isActive = route === href;
  return (
    <a href={`#${href}`} className={`flex items-center px-4 py-2.5 rounded-lg transition-colors duration-200 ${
        isActive 
        ? 'bg-blue-600 text-white shadow-lg' 
        : 'text-gray-400 hover:bg-gray-700 hover:text-white'
      }`}>
      <Icon className="w-5 h-5" />
      <span className="ml-4 font-medium">{label}</span>
    </a>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen, setSidebarOpen, route }) => {
  return (
    <>
      {/* Overlay for mobile */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-20 transition-opacity lg:hidden ${
          sidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setSidebarOpen(false)}
      ></div>

      {/* Sidebar */}
      <aside className={`fixed lg:relative inset-y-0 left-0 w-64 bg-gray-800 dark:bg-gray-950 text-white p-4 transform transition-transform duration-300 z-30 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 flex flex-col`}>
        <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Bot className="w-8 h-8 text-blue-400" />
              <span className="text-xl font-bold ml-2">FinControl</span>
            </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-gray-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <nav className="mt-10 flex-1 space-y-2">
          {navItems.map(item => (
            <NavLink key={item.href} {...item} route={route} />
          ))}
        </nav>

        <div className="mt-auto">
            <div className="text-center text-xs text-gray-500">
                <p>&copy; 2024 FinControl</p>
                <p>Versão 1.0.0</p>
            </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;