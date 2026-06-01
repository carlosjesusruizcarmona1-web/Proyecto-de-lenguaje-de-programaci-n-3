import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, KeyRound, User, Briefcase, ChevronRight } from 'lucide-react';
import { db } from '../db/database';
import { useTheme } from '../context/ThemeContext';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { theme } = useTheme();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (isLogin) {
        // Lógica de inicio de sesión
        const user = await db.users.where({ username: formData.username, password: formData.password }).first();
        if (user) {
          localStorage.setItem('app-user', JSON.stringify({ id: user.id, username: user.username, role: user.role }));
          navigate('/'); // Redirigir al POS
        } else {
          setError('Credenciales incorrectas');
        }
      } else {
        // Lógica de registro
        const exists = await db.users.where({ username: formData.username }).first();
        if (exists) {
          setError('El nombre de usuario ya existe');
          return;
        }
        const newId = await db.users.add({
          username: formData.username,
          password: formData.password,
          role: 'admin' // Por defecto creando usuarios admin para esta app
        });
        localStorage.setItem('app-user', JSON.stringify({ id: newId, username: formData.username, role: 'admin' }));
        navigate('/');
      }
    } catch (err) {
      setError('Error al conectar con la base de datos local');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-secondary)] p-4 relative overflow-hidden">
      
      {/* Decorative background elements based on theme */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-[var(--accent-color)] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-[var(--success)] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-[var(--accent-hover)] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div className="glass-card w-full max-w-md p-8 relative z-10 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl">
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-[var(--accent-color)] rounded-2xl flex items-center justify-center shadow-lg mb-4 transform rotate-3">
            <ShoppingBag className="text-white" size={32} />
          </div>
          <h2 className="text-3xl font-bold text-[var(--text-primary)]">VentasApp</h2>
          <p className="text-[var(--text-secondary)] mt-2">
            {isLogin ? 'Ingresa a tu panel de gestión' : 'Crea una cuenta en el dispositivo'}
          </p>
        </div>

        {error && (
          <div className="bg-[var(--danger)] text-white p-3 rounded-lg mb-6 text-sm flex items-center gap-2 animate-bounce">
             ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="text-sm font-medium text-[var(--text-secondary)] mb-1 flex items-center gap-2">
              <User size={16} /> Usuario
            </label>
            <input 
              type="text"
              name="username"
              required
              placeholder="Ej: admin_ventas"
              className="input-field py-3"
              value={formData.username}
              onChange={handleInputChange}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-[var(--text-secondary)] mb-1 flex items-center gap-2">
              <KeyRound size={16} /> Contraseña
            </label>
            <input 
              type="password"
              name="password"
              required
              placeholder="••••••••"
              className="input-field py-3"
              value={formData.password}
              onChange={handleInputChange}
            />
          </div>

          <button 
            type="submit"
            className="btn-primary flex items-center justify-center gap-2 py-3 mt-4 text-lg shadow-md hover:shadow-lg transform active:scale-95 transition-all"
          >
            {isLogin ? 'Iniciar Sesión' : 'Registrarse'} <ChevronRight size={20} />
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            type="button"
            onClick={() => {setIsLogin(!isLogin); setError(''); setFormData({username: '', password: ''})}}
            className="text-[var(--accent-color)] hover:text-[var(--accent-hover)] font-medium transition-colors"
          >
            {isLogin ? '¿No tienes cuenta? Regístrate aquí' : '¿Ya tienes cuenta? Inicia sesión'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
