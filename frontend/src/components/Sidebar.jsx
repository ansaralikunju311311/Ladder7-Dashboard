import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, BarChart3 } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { to: '/', name: 'Dashboard', icon: LayoutDashboard },
    { to: '/users', name: 'User Management', icon: Users },
  ];

  return (
    <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col h-screen sticky top-0 transition-colors duration-200">
      <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
        <div className="bg-primary-600 text-white p-2 rounded-xl">
          <BarChart3 className="w-6 h-6" />
        </div>
        <div>
          <h1 className="font-bold text-lg text-slate-800 dark:text-white leading-none">Ladder 7</h1>
          <span className="text-xs text-slate-500 dark:text-slate-400">Analytics Hub</span>
        </div>
      </div>
      
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              {item.name}
            </NavLink>
          );
        })}
      </nav>
      
    
      
    </aside>
  );
};

export default Sidebar;
