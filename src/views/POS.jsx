import React, { useState, useEffect } from 'react';
import { db } from '../db/database';
import { Search, ShoppingCart, User, CreditCard, Plus, Minus, Trash2, Printer, X, DollarSign, Settings } from 'lucide-react';
import { format } from 'date-fns';
import { useCurrency } from '../context/CurrencyContext';

const POS = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState([]);
  const [clientName, setClientName] = useState('');
  const [clientCedula, setClientCedula] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Efectivo');
  const [paymentReference, setPaymentReference] = useState('');
  const [receiptData, setReceiptData] = useState(null);
  const [rateModalOpen, setRateModalOpen] = useState(false);
  const [manualRates, setManualRatesState] = useState({ usd: '', eur: '' });
  const [showSearch, setShowSearch] = useState(false);
  const [showRates, setShowRates] = useState(false);
  
  const { rates, isManualMode, setManualRates, setAutoRates, fetchRates, loading } = useCurrency();

  const getPriceInUSD = (price, currency) => {
    const p = Number(price) || 0;
    if (!rates || !rates.USD || !rates.EUR) return p;
    if (currency === 'VES') return p / rates.USD;
    if (currency === 'EUR') return p * (rates.EUR / rates.USD);
    return p;
  };

  const getSymbol = (currency) => currency === 'VES' ? 'Bs ' : currency === 'EUR' ? '€' : '$';
  
  useEffect(() => {
    const fetchProducts = async () => {
      const all = await db.products.toArray();
      setProducts(all);
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    if (rates) {
      setManualRatesState({ usd: rates.USD, eur: rates.EUR });
    }
  }, [rates]);

  const addToCart = (product) => {
    if (product.stock <= 0) return alert('Producto sin stock');
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      if (existing.qty >= product.stock) return alert('Límite de stock alcanzado');
      setCart(cart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const updateQty = (id, delta) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const product = products.find(p => p.id === id);
        const newQty = item.qty + delta;
        if (newQty > 0 && newQty <= product.stock) {
          return { ...item, qty: newQty };
        }
      }
      return item;
    }));
  };

  const removeFromCart = (id) => setCart(cart.filter(item => item.id !== id));

  const subtotal = cart.reduce((acc, item) => acc + (getPriceInUSD(item.price, item.currency || 'USD') * (Number(item.qty) || 0)), 0);
  const total = Number(subtotal) || 0; // Se puede agregar lógica de impuestos aquí si es necesario

  const handleCheckout = async (isDebt = false) => {
    if (cart.length === 0) return alert('El carrito está vacío');
    if (!clientName.trim()) return alert('Se requiere el nombre del cliente.');

    if (isDebt) {
      const configStr = localStorage.getItem('creditLimitConfig');
      const legacyMax = parseInt(localStorage.getItem('maxCreditsPerClient')) || 0;
      const config = configStr ? JSON.parse(configStr) : { type: 'count', countValue: legacyMax };

      const pendingDebts = await db.debts.where('status').equals('pending').toArray();
      const clientDebts = pendingDebts.filter(d => d.clientName.toLowerCase() === clientName.trim().toLowerCase());

      if (config.type === 'count' && config.countValue > 0) {
        if (clientDebts.length >= config.countValue) {
           return alert(`No se puede conceder el crédito porque la persona alcanzó el límite máximo de facturas pendientes (${config.countValue}).`);
        }
      }

      if (config.type === 'amount' && config.amountValue > 0) {
        const cartTotalUSD = total; 
        const historicTotalUSD = clientDebts.reduce((acc, d) => acc + (Number(d.amount) || 0), 0);
        const overallTotalUSD = cartTotalUSD + historicTotalUSD;
        
        const limitInUSD = getPriceInUSD(config.amountValue, config.amountCurrency);
        // Evitar divisiones por cero o NaN
        if (limitInUSD > 0 && overallTotalUSD > limitInUSD) {
           return alert(`No se puede conceder el crédito porque excederá el límite de deuda por monto: ${config.amountValue} ${config.amountCurrency}.`);
        }
      }

      if (config.type === 'product' && config.productId && config.productQty > 0) {
        const cartQty = cart.find(c => String(c.id) === String(config.productId))?.qty || 0;
        const historicQty = clientDebts.reduce((acc, d) => {
           const item = d.items?.find(i => String(i.id) === String(config.productId));
           return acc + (item?.qty || 0);
        }, 0);
        
        if (cartQty + historicQty > config.productQty) {
           return alert(`No se puede conceder el crédito porque excederá el límite de cantidad (${config.productQty}) para el producto restringido.`);
        }
      }
    }

    const dateStr = format(new Date(), "yyyy-MM-dd HH:mm:ss");

    try {
      // 1. Reducir inventario
      for (const item of cart) {
        const prod = await db.products.get(item.id);
        await db.products.update(item.id, { stock: prod.stock - item.qty });
      }

      // 2. Guardar registro
      if (isDebt) {
        await db.debts.add({
          date: dateStr,
          clientName: clientName.trim(),
          clientCedula: clientCedula.trim(),
          amount: total,
          status: 'pending',
          items: cart
        });
        alert('Deuda registrada correctamente.');
      } else {
        await db.sales.add({
          date: dateStr,
          total: total,
          paymentMethod,
          paymentReference: ['Transferencia', 'Pago Móvil', 'Divisa'].includes(paymentMethod) ? paymentReference : '',
          clientName: clientName.trim(),
          clientCedula: clientCedula.trim(),
          items: cart,
          totalVES: rates ? total * rates.USD : null
        });
        alert('Venta completada correctamente.');
      }

      // Guardar captura para el recibo antes de reiniciar
      setReceiptData({
        items: [...cart],
        total: total,
        clientName: clientName.trim(),
        clientCedula: clientCedula.trim(),
        paymentMethod: isDebt ? 'Crédito' : paymentMethod,
        paymentReference: ['Transferencia', 'Pago Móvil', 'Divisa'].includes(paymentMethod) ? paymentReference : '',
        date: dateStr,
        isDebt,
        ratesSnapshot: rates || null
      });

      // Reiniciar
      setCart([]);
      setClientName('');
      setClientCedula('');
      setPaymentMethod('Efectivo');
      setPaymentReference('');
      const all = await db.products.toArray();
      setProducts(all);
    } catch (e) {
      console.error(e);
      alert('Error procesando la transacción');
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (p.category && p.category.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="flex flex-col lg:flex-row h-auto min-h-full lg:h-full gap-6">
      
      {/* LEFT: Products Selector */}
      <div className="flex-1 flex flex-col h-[50vh] lg:h-auto lg:min-h-0">
        <div className="flex justify-between items-center mb-4 relative z-20">
          <h1 className="text-2xl font-bold text-[var(--accent-color)] flex items-center gap-2">
            Punto de Venta
          </h1>
          <div className="flex gap-2">
            <button 
              onClick={() => { setShowSearch(!showSearch); setShowRates(false); }}
              className={`p-2 rounded-xl transition-colors ${showSearch ? 'bg-[var(--accent-color)] text-white shadow-md' : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:bg-[var(--border-color)]'}`}
              title="Buscar Productos"
            >
              <Search size={22} />
            </button>
            {rates && (
              <button 
                onClick={() => { setShowRates(!showRates); setShowSearch(false); }}
                className={`p-2 rounded-xl transition-colors ${showRates ? 'bg-[var(--success)] text-white shadow-md' : 'bg-[var(--bg-secondary)] text-[var(--success)] hover:bg-[var(--border-color)]'}`}
                title="Ver Tasas de Cambio"
              >
                <DollarSign size={22} />
              </button>
            )}
          </div>

          {/* Collapsible Options Container (Overlay Mode) */}
          {(showRates && rates) && (
            <div className="absolute top-full left-0 right-0 mt-2">
              <button 
                onClick={() => setRateModalOpen(true)}
                className="text-xs font-semibold text-[var(--text-secondary)] bg-[var(--bg-secondary)] hover:bg-[var(--border-color)] transition-colors p-3 rounded-xl border border-[var(--border-color)] flex items-center justify-between gap-4 w-full text-left shadow-xl animate-in fade-in slide-in-from-top-2 duration-200"
                title="Configurar tasas"
              >
                 <div className="flex gap-4">
                   <span><DollarSign size={14} className="inline"/> Tasa BCV: {rates.USD} Bs</span>
                   <span>€ Tasa EUR: {rates.EUR} Bs</span>
                 </div>
                 <div className="flex items-center gap-1 text-[var(--accent-color)] ml-4">
                   {isManualMode ? <span className="bg-[var(--warning)] text-white px-2 py-0.5 rounded-md text-[10px] font-bold">MANUAL</span> : <span className="bg-[var(--success)] text-white px-2 py-0.5 rounded-md text-[10px] font-bold">AUTO</span>}
                   <Settings size={16} />
                 </div>
              </button>
            </div>
          )}
          
          {showSearch && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-[var(--bg-secondary)] rounded-xl shadow-xl border border-[var(--border-color)] animate-in fade-in slide-in-from-top-2 duration-200 overflow-hidden">
              <Search className="absolute left-3 top-3.5 text-[var(--text-secondary)]" size={18} />
              <input 
                type="text" 
                placeholder="Buscar producto por nombre o categoría..." 
                className="bg-transparent text-[var(--text-primary)] pl-10 py-3 w-full focus:outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                autoFocus
              />
            </div>
          )}
        </div>

        <div className="flex-1 overflow-auto pr-2 grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-max">
          {filteredProducts.map(product => (
            <div 
              key={product.id} 
              onClick={() => addToCart(product)}
              className={`glass-card p-4 cursor-pointer transition-transform hover:scale-105 ${product.stock <= 0 ? 'opacity-50 pointer-events-none' : ''}`}
            >
              <div className="font-semibold text-[var(--text-primary)] truncate" title={product.name}>{product.name}</div>
              <div className="text-sm font-medium text-[var(--success)] mt-1">
                {getSymbol(product.currency || 'USD')}{product.price.toFixed(2)}
              </div>
              <div className={`text-xs mt-2 ${product.stock <= 5 ? 'text-[var(--danger)]' : 'text-[var(--text-secondary)]'}`}>
                En stock: {product.stock}
              </div>
            </div>
          ))}
          {filteredProducts.length === 0 && (
            <div className="col-span-full text-center text-[var(--text-secondary)] py-8">No hay productos disponibles.</div>
          )}
        </div>
      </div>

      {/* RIGHT: Cart & Checkout */}
      <div className="w-full lg:w-96 glass-card p-4 sm:p-6 flex flex-col lg:h-full shrink-0 flex-none h-auto">
        <h2 className="text-xl font-bold border-b border-[var(--border-color)] pb-4 mb-4 flex items-center gap-2 text-[var(--text-primary)]">
          <ShoppingCart /> Ticket de Venta
        </h2>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto pr-2 flex flex-col gap-3 min-h-[200px]">
          {cart.map(item => (
            <div key={item.id} className="flex justify-between items-center group bg-[var(--bg-secondary)] p-2 rounded-lg border border-[var(--border-color)] shrink-0">
              <div className="flex-1 min-w-0 pr-2">
                <div className="font-medium text-sm text-[var(--text-primary)] truncate">{item.name}</div>
                <div className="text-xs text-[var(--text-secondary)]">
                  {getSymbol(item.currency || 'USD')}{item.price.toFixed(2)} c/u
                </div>
              </div>
              <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                <button onClick={() => updateQty(item.id, -1)} className="p-1.5 sm:p-2 rounded-lg bg-[var(--danger)]/10 text-[var(--danger)] border border-[var(--danger)]/20 hover:bg-[var(--danger)] hover:text-white transition-colors">
                  <Minus size={16}/>
                </button>
                <span className="text-sm font-bold w-6 text-center">{item.qty}</span>
                <button onClick={() => updateQty(item.id, 1)} className="p-1.5 sm:p-2 rounded-lg bg-[var(--success)]/10 text-[var(--success)] border border-[var(--success)]/20 hover:bg-[var(--success)] hover:text-white transition-colors">
                  <Plus size={16}/>
                </button>
                <button onClick={() => removeFromCart(item.id)} className="p-1.5 sm:p-2 ml-1 text-[var(--danger)] hover:bg-[var(--danger)]/10 rounded-lg transition-colors">
                  <Trash2 size={18}/>
                </button>
              </div>
            </div>
          ))}
          {cart.length === 0 && (
            <div className="m-auto text-center text-[var(--text-secondary)]">
              Agrega productos para comenzar
            </div>
          )}
        </div>

        {/* Checkout Info */}
        <div className="mt-4 pt-4 border-t border-[var(--border-color)]">
          
          <div className="flex flex-col gap-3 mb-6">
            <div className="relative">
              <User className="absolute left-3 top-3 text-[var(--text-secondary)]" size={16} />
              <input 
                type="text" 
                placeholder="Nombre del Cliente" 
                className="input-field pl-9 text-sm"
                value={clientName}
                onChange={e => setClientName(e.target.value)}
              />
            </div>
            <div className="relative">
              <User className="absolute left-3 top-3 text-[var(--text-secondary)]" size={16} />
              <input 
                type="text" 
                placeholder="Cédula del Cliente" 
                className="input-field pl-9 text-sm"
                value={clientCedula}
                onChange={e => setClientCedula(e.target.value)}
              />
            </div>
            <div className="relative">
              <CreditCard className="absolute left-3 top-3 text-[var(--text-secondary)]" size={16} />
              <select 
                className="input-field pl-9 text-sm appearance-none"
                value={paymentMethod}
                onChange={e => setPaymentMethod(e.target.value)}
              >
                <option value="Efectivo">Efectivo</option>
                <option value="Tarjeta">Tarjeta</option>
                <option value="Transferencia">Transferencia</option>
                <option value="Pago Móvil">Pago Móvil</option>
                <option value="Divisa">Divisa</option>
              </select>
            </div>
            {['Transferencia', 'Pago Móvil', 'Divisa'].includes(paymentMethod) && (
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Número de Referencia" 
                  className="input-field pl-3 text-sm border border-[var(--border-color)]"
                  value={paymentReference}
                  onChange={e => setPaymentReference(e.target.value)}
                />
              </div>
            )}
          </div>

          <div className="flex flex-col mb-6">
            <div className="flex justify-between items-center">
              <span className="text-lg font-medium text-[var(--text-secondary)]">Total (Ref):</span>
              <span className="text-3xl font-bold text-[var(--text-primary)]">${total.toFixed(2)}</span>
            </div>
            {rates && (
               <div className="flex justify-between mt-2 text-sm font-semibold">
                  <span className="text-[var(--text-secondary)]">Total:</span>
                  <div className="text-right">
                    <div className="text-[var(--success)]">Bs {(total * rates.USD).toFixed(2)}</div>
                    <div className="text-[var(--accent-color)] opacity-80">€ {(total / (rates.EUR / rates.USD)).toFixed(2)}</div>
                  </div>
               </div>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <button 
              onClick={() => handleCheckout(false)}
              className="w-full bg-[var(--success)] text-white font-bold py-3 rounded-xl shadow-md hover:shadow-lg transition-all active:scale-95"
            >
              Completar Venta
            </button>
            <button 
              onClick={() => handleCheckout(true)}
              className="w-full bg-transparent border-2 border-[var(--warning)] text-[var(--warning)] font-bold py-3 rounded-xl hover:bg-[var(--warning)] hover:text-white transition-all active:scale-95"
            >
              Dar Crédito
            </button>
          </div>
        </div>

      </div>

      {/* RECEIPT MODAL */}
      {receiptData && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 print:p-0 print:bg-white invoice-overlay">
          <div className="bg-white text-black w-full max-w-sm rounded-2xl shadow-2xl flex flex-col max-h-[90vh] print:max-h-none print:shadow-none print:w-full print:max-w-full receipt-print">
            
            {/* Scrollable Receipt Content */}
            <div className="p-6 overflow-y-auto flex-1">
              <div className="text-center mb-6 border-b border-gray-300 pb-4">
                <h2 className="text-2xl font-bold uppercase tracking-widest">VentasApp</h2>
                <div className="text-sm text-gray-500 mt-1">Ticket de Venta</div>
              </div>

              <div className="text-sm space-y-1 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-500">Fecha:</span>
                  <span className="font-medium">{receiptData.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Cliente:</span>
                  <span className="font-medium text-right">
                    {receiptData.clientName}
                    {receiptData.clientCedula && <><br/><span className="text-xs text-gray-500 font-normal">CI: {receiptData.clientCedula}</span></>}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Método:</span>
                  <span className="font-medium">{receiptData.paymentMethod}</span>
                </div>
                {receiptData.paymentReference && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">Referencia:</span>
                    <span className="font-medium">{receiptData.paymentReference}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-b border-gray-300 py-3 mb-6">
                <div className="flex justify-between text-xs font-bold text-gray-500 uppercase mb-2">
                  <span>Cant x Prod</span>
                  <span>Monto</span>
                </div>
                <div className="space-y-2">
                  {receiptData.items.map(item => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <div className="flex-1 pr-4">
                        <div>{item.name}</div>
                        <div className="text-xs text-gray-500">{item.qty} x {getSymbol(item.currency)}{item.price.toFixed(2)}</div>
                      </div>
                      <div className="font-medium">${(getPriceInUSD(item.price, item.currency) * item.qty).toFixed(2)}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center text-lg font-bold border-t border-gray-300 pt-3">
                <span>TOTAL:</span>
                <div className="text-right">
                   <div>${receiptData.total.toFixed(2)}</div>
                   {receiptData.ratesSnapshot && (
                     <div className="text-sm font-normal text-gray-600">Bs {(receiptData.total * receiptData.ratesSnapshot.USD).toFixed(2)}</div>
                   )}
                </div>
              </div>
              
              <div className="text-center text-xs text-gray-400 mt-8">
                *** GRACIAS POR SU COMPRA ***
              </div>
            </div>

            {/* Actions */}
            <div className="p-4 bg-gray-50 border-t border-gray-200 rounded-b-2xl flex gap-3 print:hidden">
              <button 
                onClick={() => window.print()}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <Printer size={20} /> Imprimir
              </button>
              <button 
                onClick={() => setReceiptData(null)}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                <X size={20} /> Cerrar
              </button>
            </div>
            
          </div>
        </div>
      )}

      {/* RATE SETTINGS MODAL */}
      {rateModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="glass-card w-full max-w-sm p-6 transform scale-100 transition-transform">
            <h2 className="text-xl font-bold mb-4 text-[var(--text-primary)] flex items-center gap-2">
              <Settings /> Configurar Tasas
            </h2>

            <div className="flex flex-col gap-4 mb-6">
              <div>
                <label className="text-sm font-medium text-[var(--text-secondary)] mb-1 block">
                  Tasa Dólar (USD a Bs)
                </label>
                <input 
                  type="number"
                  step="0.01"
                  className="input-field"
                  value={manualRates.usd}
                  onChange={(e) => setManualRatesState({...manualRates, usd: e.target.value})}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-[var(--text-secondary)] mb-1 block">
                  Tasa Euro (EUR a Bs)
                </label>
                <input 
                  type="number"
                  step="0.01"
                  className="input-field"
                  value={manualRates.eur}
                  onChange={(e) => setManualRatesState({...manualRates, eur: e.target.value})}
                />
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button 
                onClick={() => {
                  const usd = parseFloat(manualRates.usd);
                  const eur = parseFloat(manualRates.eur);
                  if (usd > 0 && eur > 0) {
                    setManualRates(usd, eur);
                    setRateModalOpen(false);
                  } else {
                    alert("Ingrese un valor válido mayor a 0");
                  }
                }}
                className="btn-primary"
              >
                Guardar Tasas Manuales
              </button>
              
              <button 
                onClick={() => {
                  setAutoRates();
                  setRateModalOpen(false);
                }}
                className="bg-transparent border border-[var(--success)] text-[var(--success)] font-bold py-2 rounded-xl hover:bg-[var(--success)] hover:text-white transition-colors"
                disabled={loading}
              >
                {loading ? 'Sincronizando...' : 'Regresar a Modo Automático (Internet)'}
              </button>

              <button 
                onClick={() => setRateModalOpen(false)}
                className="text-sm text-[var(--text-secondary)] mt-2 hover:text-[var(--text-primary)]"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default POS;
