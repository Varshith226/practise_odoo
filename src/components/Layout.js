import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, ShoppingCart, FileText, Package, LogOut, 
  BarChart, Settings, ShoppingBag, CreditCard, Tag
} from 'lucide-react';

export default function Layout({ type = 'admin' }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Admin Navigation
  const adminLinks = [
    { path: '/app', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/app/products', label: 'Products', icon: Package },
    { path: '/app/subscriptions', label: 'Subscriptions', icon: FileText },
    { path: '/app/reporting', label: 'Reporting', icon: BarChart },
    { path: '/app/configuration', label: 'Configuration', icon: Settings },
    { path: '/app/discounts', label: 'Discounts', icon: Tag },
    { path: '/app/payments', label: 'Payments', icon: CreditCard },
  ];

  // Portal Navigation (Updated based on summary)
  const portalLinks = [
    { path: '/portal', label: 'Home', icon: LayoutDashboard },
    { path: '/portal/shop', label: 'Shop', icon: ShoppingBag },
    { path: '/portal/cart', label: 'Cart', icon: ShoppingCart },
    { path: '/portal/orders', label: 'My Orders', icon: FileText },
    { path: '/portal/subscription', label: 'My Subscription', icon: CreditCard },
  ];

  const links = type === 'portal' ? portalLinks : adminLinks;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-primary text-white flex flex-col shrink-0">
        <div className="p-6 text-2xl font-bold tracking-tight">Odoo Sub</div>
        
        <nav className="flex-1 px-2 space-y-2 mt-4 overflow-y-auto">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-3 px-4 py-3 rounded transition-colors ${
                  isActive ? 'bg-white/10 text-white' : 'text-white/70 hover:bg-white/5'
                }`}
              >
                <Icon size={20} />
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 mt-auto">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-bold text-white">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div className="text-sm truncate">
              <p className="font-medium truncate">{user?.name}</p>
              <p className="text-xs text-white/60 capitalize">{user?.role}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 w-full px-2 py-2 text-sm text-red-200 hover:text-white transition"
          >
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
}