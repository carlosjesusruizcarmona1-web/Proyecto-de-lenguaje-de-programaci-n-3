import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, 
  Package, 
  CreditCard, 
  History, 
  StickyNote, 
  LogOut,
  Palette,
  Menu,
  X
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Layout = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const { theme, changeTheme } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userLog');
    navigate('/login');
  };

  const navItems = [
    { name: 'Punto de Venta', icon: ShoppingBag, path: '/' },
    { name: 'Inventario', icon: Package, path: '/inventory' },
    { name: 'Créditos', icon: CreditCard, path: '/debts' },
    { name: 'Registro de Ventas', icon: History, path: '/history' },
    { name: 'Notas', icon: StickyNote, path: '/notes' },
  ];

  const themes = [
    { id: 'light', name: 'Claro' },
    { id: 'dark', name: 'Oscuro' },
    { id: 'blue', name: 'Azul' },
    { id: 'green', name: 'Verde' },
    { id: 'purple', name: 'Púrpura' },
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Mobile sidebar toggle */}
      <button 
        className="md:hidden fixed z-50 bottom-4 right-4 p-3 bg-[var(--accent-color)] text-white rounded-full shadow-lg"
        onClick={() => setSidebarOpen(!isSidebarOpen)}
      >
        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside 
        className={`glass-card fixed md:relative z-40 w-64 h-[calc(100vh-2rem)] m-4 flex flex-col justify-between transition-transform duration-300 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-[150%] md:translate-x-0'
        }`}
      >
        <div>
          <div className="p-6">
            <h1 className="text-2xl font-bold text-[var(--accent-color)] flex items-center gap-2">
              <ShoppingBag className="text-[var(--accent-color)]" size={28}/>
              VentasApp
            </h1>
            <div className="mt-3 text-sm font-medium text-[var(--text-secondary)] flex flex-col">
              <span>{currentTime.toLocaleDateString()}</span>
              <span>{currentTime.toLocaleTimeString()}</span>
            </div>
          </div>

          <nav className="mt-4 px-4 flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive 
                    ? 'bg-[var(--accent-color)] text-white' 
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'
                  }`
                }
              >
                <item.icon size={20} />
                <span className="font-medium">{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="p-4 flex flex-col gap-4 border-t border-[var(--border-color)]">
          {/* Theme Selector */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] mb-2 px-2">
              <Palette size={16} /> Tema Visual
            </label>
            <div className="flex gap-2 justify-center">
              {themes.map(t => (
                <button
                  key={t.id}
                  onClick={() => changeTheme(t.id)}
                  title={t.name}
                  className={`w-6 h-6 rounded-full border-2 ${theme === t.id ? 'border-[var(--accent-color)] scale-110' : 'border-transparent'} transition-transform`}
                  style={{
                    backgroundColor: 
                      t.id === 'light' ? '#ffffff' : 
                      t.id === 'dark' ? '#1f2937' : 
                      t.id === 'blue' ? '#3b82f6' : 
                      t.id === 'green' ? '#10b981' : '#9333ea'
                  }}
                />
              ))}
            </div>
          </div>
          
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 text-[var(--danger)] hover:bg-[var(--bg-secondary)] rounded-lg transition-colors font-medium"
          >
            <LogOut size={20} />
            Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 h-screen overflow-y-auto p-4 md:p-8 ml-0">
        <div className="mx-auto max-w-7xl min-h-full flex flex-col pb-20 md:pb-0">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;
