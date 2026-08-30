import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { Cloud, Bell, LogOut, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-slate-800 border-b border-slate-700 p-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/dashboard" className="flex items-center gap-2 text-xl font-bold text-sky-400">
          <Cloud className="w-6 h-6" />
          WeatherTracker
        </Link>
        <div className="flex items-center gap-6">
          <Link to="/dashboard" className="flex items-center gap-2 hover:text-sky-400 transition-colors">
            <LayoutDashboard className="w-5 h-5" />
            <span className="hidden sm:inline">Dashboard</span>
          </Link>
          <Link to="/alerts" className="flex items-center gap-2 hover:text-sky-400 transition-colors">
            <Bell className="w-5 h-5" />
            <span className="hidden sm:inline">Alerts</span>
          </Link>
          <div className="h-6 w-px bg-slate-600 mx-2"></div>
          <div className="flex items-center gap-4">
            <span className="text-slate-300 hidden md:inline">Welcome, {user?.name}</span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors bg-slate-700/50 hover:bg-slate-700 px-3 py-1.5 rounded-lg"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
