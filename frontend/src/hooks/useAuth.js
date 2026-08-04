import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      // Simular verificación del token
      setUser({ id: 1, nombre: 'Ing. Yeimi Ordoñez', email: 'yeimi@invernaderos.com' });
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Simular login
      if (email === 'admin@siga.com' && password === 'admin123') {
        localStorage.setItem('token', 'fake-jwt-token');
        setUser({ id: 1, nombre: 'Ing. Yeimi Ordoñez', email });
        toast.success('¡Bienvenido a SIGA!');
        navigate('/dashboard');
        return true;
      }
      toast.error('Credenciales incorrectas');
      return false;
    } catch (error) {
      toast.error('Error al iniciar sesión');
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    toast.success('Sesión cerrada');
    navigate('/login');
  };

  return { user, loading, login, logout };
};

export default useAuth;