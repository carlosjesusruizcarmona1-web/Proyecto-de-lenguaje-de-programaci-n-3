import React, { useState, useEffect } from 'react';
import { db } from '../db/database';
import { Plus, Edit2, Trash2, Search, Package } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';

const Inventory = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ id: null, name: '', stock: '', price: '', category: '', currency: 'USD' });
  const { rates } = useCurrency();

  const loadProducts = async () => {
    const all = await db.products.toArray();
    setProducts(all);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const productData = {
      name: formData.name,
      stock: parseInt(formData.stock),
      price: parseFloat(formData.price),
      category: formData.category || 'General',
      currency: formData.currency || 'USD',
    };

    if (formData.id) {
      await db.products.update(formData.id, productData);
    } else {
      await db.products.add(productData);
    }

    setFormData({ id: null, name: '', stock: '', price: '', category: '', currency: 'USD' });
    setIsModalOpen(false);
    loadProducts();
  };

  const handleDelete = async (id) => {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
      await db.products.delete(id);
      loadProducts();
    }
  };

  const openEdit = (prod) => {
    setFormData({
      id: prod.id,
      name: prod.name,
      stock: prod.stock,
      price: prod.price,
      category: prod.category,
      currency: prod.currency || 'USD'
    });
    setIsModalOpen(true);
  };

  const filteredProducts = products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[var(--accent-color)] flex items-center gap-2">
            <Package /> Inventario
          </h1>
          <p className="text-[var(--text-secondary)]">Gestiona tus productos y existencias</p>
        </div>
        
        <button 
          onClick={() => { setFormData({ id: null, name: '', stock: '', price: '', category: '' }); setIsModalOpen(true); }}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={20} /> Nuevo Producto
        </button>
      </div>

      <div className="glass-card p-6 flex-1 flex flex-col overflow-hidden">
        <div className="mb-4 relative">
          <Search className="absolute left-3 top-3 text-[var(--text-secondary)]" size={20} />
          <input 
            type="text" 
            placeholder="Buscar por nombre..." 
            className="input-field pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex-1 overflow-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--border-color)] text-[var(--text-secondary)]">
                <th className="py-3 px-4 font-semibold text-sm">ID</th>
                <th className="py-3 px-4 font-semibold text-sm">Nombre</th>
                <th className="py-3 px-4 font-semibold text-sm">Categoría</th>
                <th className="py-3 px-4 font-semibold text-sm">Stock</th>
                <th className="py-3 px-4 font-semibold text-sm">Precio</th>
                <th className="py-3 px-4 font-semibold text-sm text-right">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map(product => (
                <tr key={product.id} className="border-b border-[var(--border-color)] hover:bg-[var(--bg-secondary)] transition-colors">
                  <td className="py-3 px-4 text-sm font-mono text-[var(--text-secondary)]">#{product.id}</td>
                  <td className="py-3 px-4 font-medium text-[var(--text-primary)]">{product.name}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 bg-[var(--bg-secondary)] border border-[var(--border-color)] rounded-full text-xs text-[var(--text-secondary)]">
                      {product.category}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`font-semibold ${product.stock <= 5 ? 'text-[var(--danger)]' : 'text-[var(--text-primary)]'}`}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-semibold text-[var(--success)]">
                    {product.currency === 'VES' ? 'Bs ' : product.currency === 'EUR' ? '€' : '$'}
                    {product.price.toFixed(2)}
                  </td>
                  <td className="py-3 px-4 flex justify-end gap-2">
                    <button onClick={() => openEdit(product)} className="p-2 text-[var(--accent-color)] hover:bg-[var(--bg-secondary)] rounded-lg transition-colors">
                      <Edit2 size={16} />
                    </button>
                    <button onClick={() => handleDelete(product.id)} className="p-2 text-[var(--danger)] hover:bg-[var(--bg-secondary)] rounded-lg transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-[var(--text-secondary)]">
                    No se encontraron productos.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal - Could be a separate component but keeping here for simplicity */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="glass-card w-full max-w-md p-6 transform scale-100 transition-transform">
            <h2 className="text-xl font-bold mb-4 text-[var(--text-primary)]">
              {formData.id ? 'Editar Producto' : 'Añadir Producto'}
            </h2>
            <form onSubmit={handleSave} className="flex flex-col gap-4">
              <div>
                <label className="text-sm font-medium text-[var(--text-secondary)] block mb-1">Nombre</label>
                <input type="text" name="name" required className="input-field" value={formData.name} onChange={handleInputChange} />
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="text-sm font-medium text-[var(--text-secondary)] block mb-1">Stock</label>
                  <input type="number" name="stock" required min="0" className="input-field" value={formData.stock} onChange={handleInputChange} />
                </div>
                <div className="flex-1">
                  <label className="text-sm font-medium text-[var(--text-secondary)] block mb-1">Precio</label>
                  <div className="flex gap-2">
                    <input type="number" name="price" required min="0" step="0.01" className="input-field w-full" value={formData.price} onChange={handleInputChange} />
                    <select name="currency" className="input-field w-24" value={formData.currency} onChange={handleInputChange}>
                      <option value="USD">$ (USD)</option>
                      <option value="EUR">€ (EUR)</option>
                      <option value="VES">Bs (VES)</option>
                    </select>
                  </div>
                  {formData.price && rates && (
                    <div className="text-xs text-[var(--text-secondary)] mt-1 ml-1 flex flex-col gap-0.5">
                      {formData.currency !== 'USD' && <span>Base USD: ${(formData.currency === 'VES' ? formData.price / rates.USD : formData.price * (rates.EUR / rates.USD)).toFixed(2)}</span>}
                      {formData.currency !== 'VES' && <span>Equivalente Bs: {(formData.currency === 'EUR' ? formData.price * rates.EUR : formData.price * rates.USD).toFixed(2)}</span>}
                      {formData.currency !== 'EUR' && <span>Equivalente €: {(formData.currency === 'VES' ? formData.price / rates.EUR : formData.price / (rates.EUR / rates.USD)).toFixed(2)}</span>}
                    </div>
                  )}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-[var(--text-secondary)] block mb-1">Categoría</label>
                <input type="text" name="category" placeholder="Opcional" className="input-field" value={formData.category} onChange={handleInputChange} />
              </div>
              
              <div className="flex gap-3 justify-end mt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-lg font-medium hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors">
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
