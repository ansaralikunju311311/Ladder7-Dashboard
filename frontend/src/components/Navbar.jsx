import React from 'react';
import { Bell } from 'lucide-react';

const Navbar = ({ title }) => {
  return (
    <header className="h-16 border-b border-slate-200 bg-white px-8 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-bold text-slate-800 mb-0 leading-none">
          {title}
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <button
          className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors relative"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <div className="h-6 w-px bg-slate-200"></div>

        <div className="flex items-center gap-3">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop"
            alt="User avatar"
            className="w-9 h-9 rounded-full object-cover border border-slate-200"
          />
          <div className="hidden md:block text-left">
            <p className="text-sm font-semibold text-slate-700 leading-none">Ansar</p>
            <span className="text-xs text-slate-500">Administrator</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
