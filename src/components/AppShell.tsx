import React, { useState } from 'react';
import { 
  Menu, 
  X, 
  Home, 
  Package, 
  ClipboardList, 
  Truck, 
  ShoppingCart, 
  MessageSquare,
  BarChart3,
  Settings,
  ChefHat
} from 'lucide-react';

interface AppShellProps {
  children: React.ReactNode;
  variant?: 'default' | 'withSidebar';
}

const navigationItems = [
  { icon: Home, label: 'Dashboard', id: 'dashboard', active: true },
  { icon: Package, label: 'Inventory', id: 'inventory' },
  { icon: ClipboardList, label: 'Prep Lists', id: 'prep' },
  { icon: Truck, label: 'Deliveries', id: 'deliveries' },
  { icon: ShoppingCart, label: 'Orders', id: 'orders' },
  { icon: BarChart3, label: 'Analytics', id: 'analytics' },
  { icon: Settings, label: 'Settings', id: 'settings' },
];

export function AppShell({ children, variant = 'withSidebar' }: AppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('dashboard');

  return (
    <div className="min-h-screen bg-bg">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-text/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      {variant === 'withSidebar' && (
        <div className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-surface border-r border-border transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <div className="flex items-center justify-between h-16 px-6 border-b border-border">
            <div className="flex items-center space-x-2">
              <ChefHat className="h-8 w-8 text-accent" />
              <span className="text-xl font-semibold">PrepChef AI</span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-textMuted hover:text-text"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          
          <nav className="p-4 space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveNav(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`
                    w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors
                    ${activeNav === item.id 
                      ? 'bg-accent text-white' 
                      : 'text-textMuted hover:text-text hover:bg-surfaceAlt'
                    }
                  `}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      )}

      {/* Main content */}
      <div className={variant === 'withSidebar' ? 'lg:ml-64' : ''}>
        {/* Top navigation */}
        <header className="bg-surface border-b border-border h-16 flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            {variant === 'withSidebar' && (
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden text-textMuted hover:text-text"
              >
                <Menu className="h-6 w-6" />
              </button>
            )}
            <h1 className="text-lg font-semibold capitalize">
              {navigationItems.find(item => item.id === activeNav)?.label || 'Dashboard'}
            </h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="btn-secondary">
              <MessageSquare className="h-4 w-4 mr-2" />
              AI Assistant
            </button>
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
              JD
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}