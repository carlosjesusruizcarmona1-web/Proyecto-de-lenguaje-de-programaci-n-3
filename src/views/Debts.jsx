import React, { useState, useEffect } from 'react';
import { db } from '../db/database';
import { CreditCard, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';

const Debts = () => {
  const [debts, setDebts] = useState([]);
  const [products, setProducts] = useState([]);
  const [limitConfig, setLimitConfig] = useState(() => {
    const saved = localStorage.getItem('creditLimitConfig');
    if (saved) return JSON.parse(saved);
    const legacyCount = parseInt(localStorage.getItem('maxCreditsPerClient')) || 0;
    return { type: 'count', countValue: legacyCount, amountValue: 0, amountCurrency: 'USD', productId: '', productQty: 0 };
  });

  const loadDebts = async () => {
    const all = await db.debts.where('status').equals('pending').toArray();
    setDebts(all);
    const allProducts = await db.products.toArray();
    setProducts(allProducts);
  };

  const handleLimitChange = (updates) => {
    const newConfig = { ...limitConfig, ...updates };
    setLimitConfig(newConfig);
    localStorage.setItem('creditLimitConfig', JSON.stringify(newConfig));
  };

  useEffect(() => {
    loadDebts();
  }, []);

  const handlePayDebt = async (debt) => {
    if (confirm(`¿Liquidar crédito de ${debt.clientName} por $${debt.amount.toFixed(2)}?`)) {
      // Marcar deuda como pagada
      await db.debts.update(debt.id, { status: 'paid' });
      
      // Mover a ventas
      const dateStr = format(new Date(), "yyyy-MM-dd HH:mm:ss");
      await db.sales.add({
        date: dateStr,
        total: debt.amount,
        paymentMethod: 'Pago de Deuda',
        clientName: debt.clientName,
        items: debt.items
      });
      
      loadDebts();
      alert('Crédito liquidado y venta registrada.');
    }
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[var(--accent-color)] flex items-center gap-2">
            <CreditCard /> Créditos
          </h1>
          <p className="text-[var(--text-secondary)]">Gestiona los créditos de tus clientes</p>
        </div>
        <div className="glass-card p-3 flex flex-col gap-2 min-w-[320px]">
          <label className="text-sm font-semibold text-[var(--text-secondary)]">
            Configuración Límite Crédito
          </label>
          <select 
             className="input-field py-1 text-sm"
             value={limitConfig.type}
             onChange={(e) => handleLimitChange({ type: e.target.value })}
          >
             <option value="count">Por Cantidad de Entregas</option>
             <option value="amount">Por Monto Total en Divisa</option>
             <option value="product">Por Cantidad de un Producto</option>
          </select>

          {limitConfig.type === 'count' && (
             <div className="flex items-center gap-2">
                <span className="text-xs text-[var(--text-secondary)] w-24">Máx Entregas:</span>
                <input type="number" min="0" className="input-field py-1 flex-1 text-sm" value={limitConfig.countValue} onChange={(e) => handleLimitChange({ countValue: e.target.value === '' ? '' : parseInt(e.target.value) })} />
             </div>
          )}

          {limitConfig.type === 'amount' && (
             <div className="flex items-center gap-2">
                <span className="text-xs text-[var(--text-secondary)] w-24">Monto Máx:</span>
                <input type="number" step="0.01" min="0" className="input-field py-1 flex-1 text-sm" value={limitConfig.amountValue} onChange={(e) => handleLimitChange({ amountValue: e.target.value === '' ? '' : parseFloat(e.target.value) })} />
                <select className="input-field py-1 text-sm w-20" value={limitConfig.amountCurrency} onChange={(e) => handleLimitChange({ amountCurrency: e.target.value })}>
                   <option value="USD">USD</option>
                   <option value="EUR">EUR</option>
                   <option value="VES">VES</option>
                </select>
             </div>
          )}

          {limitConfig.type === 'product' && (
             <div className="flex flex-col gap-2">
                <select className="input-field py-1 text-sm" value={limitConfig.productId} onChange={(e) => handleLimitChange({ productId: e.target.value })}>
                   <option value="">Seleccione Producto...</option>
                   {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
                <div className="flex items-center gap-2">
                   <span className="text-xs text-[var(--text-secondary)] w-24">Máx Cantidad Llevada:</span>
                   <input type="number" min="0" className="input-field py-1 flex-1 text-sm" value={limitConfig.productQty} onChange={(e) => handleLimitChange({ productQty: e.target.value === '' ? '' : parseInt(e.target.value) })} />
                </div>
             </div>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-max">
        {debts.map(debt => (
          <div key={debt.id} className="glass-card p-6 flex flex-col border-l-4 border-l-[var(--warning)]">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-lg text-[var(--text-primary)]">{debt.clientName}</h3>
                <span className="text-xs text-[var(--text-secondary)]">{debt.date}</span>
              </div>
              <span className="text-xl font-bold text-[var(--warning)]">${debt.amount.toFixed(2)}</span>
            </div>
            
            <div className="text-sm text-[var(--text-secondary)] mb-4 flex-1">
              <strong>Artículos:</strong>
              <ul className="list-disc pl-4 mt-1 opacity-80">
                {debt.items?.map((item, idx) => (
                  <li key={idx}>{item.qty}x {item.name}</li>
                ))}
              </ul>
            </div>

            <button 
              onClick={() => handlePayDebt(debt)}
              className="mt-auto w-full flex items-center justify-center gap-2 bg-transparent border border-[var(--success)] text-[var(--success)] font-semibold py-2 rounded-lg hover:bg-[var(--success)] hover:text-white transition-colors"
            >
              <CheckCircle size={18} /> Liquidar Crédito
            </button>
          </div>
        ))}
        {debts.length === 0 && (
          <div className="col-span-full glass-card p-12 text-center text-[var(--text-secondary)] flex flex-col items-center">
            <CheckCircle size={48} className="text-[var(--success)] mb-4 opacity-50" />
            <h2 className="text-xl font-medium">¡No hay créditos pendientes!</h2>
            <p>Todos tus clientes están al día con sus pagos.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Debts;
