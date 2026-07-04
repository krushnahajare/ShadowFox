import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, Package, Activity } from 'lucide-react';

import { useLanguage } from '../context/LanguageContext';

const Sidebar = () => {
  const location = useLocation();
  const { t } = useLanguage();
  
  const navItems = [
    { name: t('nav.dashboard'), path: '/dashboard', icon: LayoutDashboard },
    { name: t('market.addNewProduct'), path: '/dashboard?tab=add', icon: PlusCircle },
    { name: t('dashboard.myProducts'), path: '/dashboard?tab=products', icon: Package },
    { name: t('dashboard.analytics'), path: '/dashboard?tab=analytics', icon: Activity },
  ];

  return (
    <div className="flex flex-col w-64 bg-white border-r border-gray-200 h-[calc(100vh-4rem)] sticky top-16">
      <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
        <nav className="mt-5 flex-1 px-2 space-y-1 bg-white">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || location.search === item.path.split('?')[1];
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive 
                    ? 'bg-emerald-50 text-emerald-600' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <item.icon
                  className={`mr-3 flex-shrink-0 h-6 w-6 ${
                    isActive ? 'text-emerald-600' : 'text-gray-400 group-hover:text-gray-500'
                  }`}
                  aria-hidden="true"
                />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;
