import React, { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { User } from '../types';
import { Mail, Lock, User as UserIcon, ArrowRight } from 'lucide-react';

interface AuthProps {
  onLogin: (user: User) => void;
  onSwitchMode: (mode: 'login' | 'register') => void;
  mode: 'login' | 'register';
}

export const Auth: React.FC<AuthProps> = ({ onLogin, onSwitchMode, mode }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onLogin({
        id: '123',
        name: name || 'Usuario Demo',
        email: email,
        role: 'applicant'
      });
    }, 1000);
  };

  return (
    <div className="min-h-screen w-full flex bg-slate-50">
      {/* Left Side - Visual */}
      <div className="hidden lg:flex w-1/2 bg-primary-600 relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-indigo-800" />
        <div className="relative z-10 p-12 text-white max-w-lg">
          <h1 className="text-5xl font-bold mb-6 tracking-tight">Portal de Convocatorias</h1>
          <p className="text-xl text-primary-100 leading-relaxed mb-8">
            La plataforma inteligente que conecta talento con oportunidades. Utiliza nuestra IA para destacar tu perfil y conseguir tu próximo empleo soñado.
          </p>
          <div className="grid grid-cols-2 gap-4">
             <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20">
                <h3 className="font-semibold text-lg mb-1">IA Asistida</h3>
                <p className="text-sm text-primary-100">Generación automática de cartas de presentación.</p>
             </div>
             <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20">
                <h3 className="font-semibold text-lg mb-1">Match Inteligente</h3>
                <p className="text-sm text-primary-100">Análisis de compatibilidad en tiempo real.</p>
             </div>
          </div>
        </div>
        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-primary-500 opacity-30 blur-3xl" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-indigo-500 opacity-30 blur-3xl" />
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold text-slate-900">
              {mode === 'login' ? 'Bienvenido de nuevo' : 'Crea tu cuenta'}
            </h2>
            <p className="mt-2 text-slate-500">
              {mode === 'login' 
                ? 'Ingresa tus credenciales para acceder al panel.' 
                : 'Comienza tu viaje profesional hoy mismo.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 mt-8">
            {mode === 'register' && (
              <div className="relative">
                <UserIcon className="absolute top-9 left-3 w-5 h-5 text-slate-400" />
                <Input
                  label="Nombre Completo"
                  placeholder="Ej. Juan Pérez"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-10"
                />
              </div>
            )}
            
            <div className="relative">
               <Mail className="absolute top-9 left-3 w-5 h-5 text-slate-400" />
               <Input
                label="Correo Electrónico"
                placeholder="nombre@empresa.com"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="relative">
              <Lock className="absolute top-9 left-3 w-5 h-5 text-slate-400" />
              <Input
                label="Contraseña"
                placeholder="••••••••"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10"
              />
            </div>

            {mode === 'login' && (
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded" />
                        <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-900">Recordarme</label>
                    </div>
                    <div className="text-sm">
                        <a href="#" className="font-medium text-primary-600 hover:text-primary-500">¿Olvidaste tu contraseña?</a>
                    </div>
                </div>
            )}

            <Button type="submit" variant="primary" className="w-full py-3" isLoading={isLoading}>
              {mode === 'login' ? 'Iniciar Sesión' : 'Registrarse'}
              {!isLoading && <ArrowRight className="ml-2 w-4 h-4" />}
            </Button>
          </form>

          <div className="relative my-6">
             <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div>
             <div className="relative flex justify-center text-sm"><span className="px-2 bg-slate-50 text-slate-500">O continúa con</span></div>
          </div>

          <div className="grid grid-cols-2 gap-3">
             <Button variant="outline" type="button" className="w-full">Google</Button>
             <Button variant="outline" type="button" className="w-full">LinkedIn</Button>
          </div>

          <p className="text-center text-sm text-slate-600">
            {mode === 'login' ? '¿No tienes una cuenta?' : '¿Ya tienes una cuenta?'}
            <button
              onClick={() => onSwitchMode(mode === 'login' ? 'register' : 'login')}
              className="font-medium text-primary-600 hover:text-primary-500 ml-1 transition-colors"
            >
              {mode === 'login' ? 'Regístrate gratis' : 'Inicia sesión'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};