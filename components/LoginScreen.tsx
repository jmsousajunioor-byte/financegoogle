import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { Checkbox } from './ui/Checkbox';
// FIX: Replaced missing local icons with imports from lucide-react.
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { GoogleIcon, AppleIcon } from './icons';
import { IAuthService } from '../services/authService';

interface LoginScreenProps {
  onToggleView: () => void;
  authService: IAuthService;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onToggleView, authService }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setFormError(null);

    const { error } = await authService.signIn({
        email: email,
        password: password,
    });
    
    if (error) {
        if (error.message === 'Invalid login credentials') {
            setFormError('E-mail ou senha inválidos.');
        } else if (error.message.includes('confirm your email')) {
            setFormError('Por favor, confirme seu e-mail antes de entrar.');
        } else {
            setFormError('Ocorreu um erro ao tentar fazer login.');
        }
    }
    // Em caso de sucesso, o listener onAuthStateChange em App.tsx cuidará da navegação.
    setIsLoading(false);
  };

  return (
    <div className="relative z-20">
      <Card>
        <div className="text-center">
          <h1 className="text-4xl font-black text-white tracking-wide">
            Gestão Financeira
          </h1>
          <p className="text-gray-400 mt-2 text-sm">Entre no cockpit</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <Input
            id="email"
            type="email"
            label="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            // FIX: Used Mail icon from lucide-react and added styling.
            icon={<Mail className="w-5 h-5" />}
            autoComplete="email"
            required
          />

          <div className="relative">
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              label="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              // FIX: Used Lock icon from lucide-react and added styling.
              icon={<Lock className="w-5 h-5" />}
              autoComplete="current-password"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
              aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
            >
              {/* FIX: Used Eye/EyeOff icons from lucide-react and added styling. */}
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          
          <div className="flex items-center justify-between">
            <Checkbox
              id="remember-me"
              label="Lembrar-me"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <a href="#" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
              Esqueceu a senha?
            </a>
          </div>

          <Button type="submit" isLoading={isLoading} className="w-full">
            ENTRAR
          </Button>
          
          {formError && (
            <p className="mt-4 text-center text-sm text-red-400">{formError}</p>
          )}
        </form>

        <p className="text-center text-sm text-gray-400 mt-8">
            Não tem uma conta?{' '}
            <button onClick={onToggleView} className="font-medium text-gray-400 hover:text-white transition-colors underline">
                Cadastre-se
            </button>
        </p>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-white/20" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-gray-950 px-2 text-gray-400">Ou continue com</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button className="w-full inline-flex items-center justify-center gap-3 py-2.5 px-4 rounded-lg border border-white/20 bg-white/5 backdrop-blur-sm text-white/80 font-medium hover:bg-white/10 hover:text-white hover:border-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white focus:ring-offset-gray-950">
                <GoogleIcon />
                Google
            </button>
            <button className="w-full inline-flex items-center justify-center gap-3 py-2.5 px-4 rounded-lg border border-white/20 bg-white/5 backdrop-blur-sm text-white/80 font-medium hover:bg-white/10 hover:text-white hover:border-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white focus:ring-offset-gray-950">
                <AppleIcon />
                Apple
            </button>
        </div>
      </Card>
    </div>
  );
};

export default LoginScreen;