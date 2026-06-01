import React, { useState, useEffect } from 'react';
import { db } from '../db/database';
import { History, Calendar, Trash2, ShieldAlert } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

const SalesHistory = () => {
  const [sales, setSales] = useState([]);
  const [totalSales, setTotalSales] = useState(0);
  const [passwordPrompt, setPasswordPrompt] = useState({ isOpen: false, saleId: null, password: '', error: '' });

  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));

  const loadSales = async () => {
    const allSales = await db.sales.orderBy('date').reverse().toArray();
    
    // Filtrar por fecha seleccionada
    const filteredSales = allSales.filter(sale => sale.date.startsWith(selectedDate));
    
    setSales(filteredSales);
    
    const sum = filteredSales.reduce((acc, curr) => acc + curr.total, 0);
    setTotalSales(sum);
  };

  useEffect(() => {
    loadSales();
  }, [selectedDate]);

  const confirmDelete = (saleId) => {
    setPasswordPrompt({ isOpen: true, saleId, password: '', error: '' });
  };

  const handleDelete = async (e) => {
    e.preventDefault();
    try {
      const currentUserData = JSON.parse(localStorage.getItem('app-user'));
      if (!currentUserData) {
         setPasswordPrompt({ ...passwordPrompt, error: 'Sesión no válida' });
         return;
      }
      
      const user = await db.users.get(currentUserData.id);
      if (!user || user.password !== passwordPrompt.password) {
        setPasswordPrompt({ ...passwordPrompt, error: 'Contraseña incorrecta' });
        return;
      }

      // La contraseña coincide. Restaurar inventario y eliminar venta
      const sale = await db.sales.get(passwordPrompt.saleId);
      if (sale && sale.items) {
          for (const item of sale.items) {
              const product = await db.products.get(item.id);
              if (product) {
                  await db.products.update(item.id, { stock: product.stock + item.qty });
              }
          }
      }
      await db.sales.delete(passwordPrompt.saleId);

      // Recargar lista
      setPasswordPrompt({ isOpen: false, saleId: null, password: '', error: '' });
      loadSales();
    } catch (err) {
      console.error(err);
      setPasswordPrompt({ ...passwordPrompt, error: 'Error del sistema' });
    }
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-[var(--accent-color)] flex items-center gap-2">
            <History /> Historial de Ventas
          </h1>
          <p className="text-[var(--text-secondary)]">Registro de transacciones por fecha</p>
        </div>
        <div className="flex gap-4 items-end">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-[var(--text-secondary)]">Filtrar por fecha</label>
            <input 
              type="date" 
              className="input-field py-2"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>
          <div className="glass-card px-6 py-3">
            <div className="text-sm font-medium text-[var(--text-secondary)]">Ganancias del día</div>
            <div className="text-2xl font-bold text-[var(--success)]">${totalSales.toFixed(2)}</div>
          </div>
        </div>
      </div>

      <div className="glass-card flex-1 overflow-hidden flex flex-col">
        <div className="overflow-auto flex-1">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-[var(--card-bg)] z-10 shadow-sm">
              <tr className="border-b border-[var(--border-color)] text-[var(--text-secondary)]">
                <th className="py-4 px-4 font-semibold text-sm">Fecha</th>
                <th className="py-4 px-4 font-semibold text-sm">Cliente</th>
                <th className="py-4 px-4 font-semibold text-sm">Método Pago</th>
                <th className="py-4 px-4 font-semibold text-sm">Artículos</th>
                <th className="py-4 px-4 font-semibold text-sm text-right">Total</th>
                <th className="py-4 px-4 font-semibold text-sm text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {sales.map(sale => (
                <tr key={sale.id} className="border-b border-[var(--border-color)] hover:bg-[var(--bg-secondary)] transition-colors">
                  <td className="py-4 px-4 text-sm whitespace-nowrap">
                    <div className="flex items-center gap-2 text-[var(--text-primary)]">
                       <Calendar size={14} className="text-[var(--accent-color)]"/> {sale.date}
                    </div>
                  </td>
                  <td className="py-4 px-4 font-medium text-[var(--text-primary)]">{sale.clientName}</td>
                  <td className="py-4 px-4">
                    <span className="px-2 py-1 bg-[var(--bg-secondary)] rounded-md text-xs border border-[var(--border-color)] font-medium">
                      {sale.paymentMethod} {sale.paymentReference ? `(Ref: ${sale.paymentReference})` : ''}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm text-[var(--text-secondary)]">
                    {sale.items?.length || 0} artículos
                  </td>
                  <td className="py-4 px-4 font-bold text-[var(--success)] text-right">${sale.total.toFixed(2)}</td>
                  <td className="py-4 px-4 text-center">
                    <button 
                      onClick={() => confirmDelete(sale.id)}
                      className="p-2 text-[var(--danger)] hover:bg-[var(--bg-secondary)] rounded-lg transition-colors"
                      title="Anular venta"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
              {sales.length === 0 && (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-[var(--text-secondary)]">
                    No se han registrado ventas todavía.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Password Modal */}
      {passwordPrompt.isOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="glass-card w-full max-w-sm p-6 transform scale-100 transition-transform">
            <div className="flex items-center gap-3 text-[var(--danger)] mb-4">
              <ShieldAlert size={24} />
              <h2 className="text-xl font-bold">Autorización Requerida</h2>
            </div>
            <p className="text-sm text-[var(--text-secondary)] mb-4 leading-relaxed">
              Ingresa tu contraseña para confirmar la anulación de esta venta. Los artículos regresarán al inventario.
            </p>
            {passwordPrompt.error && (
              <div className="mb-4 text-sm text-white bg-[var(--danger)] p-3 rounded-md font-medium text-center">
                {passwordPrompt.error}
              </div>
            )}
            <form onSubmit={handleDelete} className="flex flex-col gap-4">
              <input 
                type="password" 
                placeholder="Ingresa tu contraseña" 
                className="input-field"
                value={passwordPrompt.password}
                onChange={(e) => setPasswordPrompt({...passwordPrompt, password: e.target.value})}
                required
                autoFocus
              />
              <div className="flex gap-3 justify-end mt-2">
                <button 
                  type="button" 
                  onClick={() => setPasswordPrompt({ isOpen: false, saleId: null, password: '', error: '' })}
                  className="px-4 py-2 rounded-lg font-medium hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors"
                >
                  Cancelar
                </button>
                <button type="submit" className="px-4 py-2 rounded-lg font-medium bg-[var(--danger)] text-white hover:bg-red-600 transition-colors">
                  Eliminar Venta
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SalesHistory;
