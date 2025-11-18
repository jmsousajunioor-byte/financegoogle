import React, { useState, useMemo } from 'react';
import { Card } from './ui/Card';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { Checkbox } from './ui/Checkbox';
// FIX: Replaced missing local icons with imports from lucide-react.
import { User, Mail, Lock, Eye, EyeOff, CheckCircle, Circle } from 'lucide-react';
import { IAuthService } from '../services/authService';

interface RegistrationScreenProps {
  onToggleView: () => void;
  authService: IAuthService;
}

interface FormData {
    username: string;
    fullName: string;
    email: string;
    password: string;
    confirmPassword: string;
    termsAccepted: boolean;
}

interface FormErrors {
    username?: string;
    fullName?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    termsAccepted?: string;
}

const RegistrationScreen: React.FC<RegistrationScreenProps> = ({ onToggleView, authService }) => {
  const [formData, setFormData] = useState<FormData>({
    username: '',
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    termsAccepted: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  const validateField = (name: keyof FormData, value: string | boolean): string | undefined => {
    switch (name) {
      case 'username':
        if (!value) return 'Nome de usuário é obrigatório.';
        if ((value as string).length < 3) return 'Deve ter pelo menos 3 caracteres.';
        if (!/^[a-zA-Z0-9._-]+$/.test(value as string)) return 'Apenas letras, números, ., _, - são permitidos.';
        break;
      case 'fullName':
        if (!value) return 'Nome completo é obrigatório.';
        const words = (value as string).trim().split(/\s+/);
        if (words.length < 2) return 'Por favor, insira seu nome e sobrenome.';
        if (words.some(word => word.length < 2)) return 'Cada nome deve ter pelo menos 2 letras.';
        break;
      case 'email':
        if (!value) return 'E-mail é obrigatório.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value as string)) return 'Formato de e-mail inválido.';
        break;
      case 'password':
        if (!value) return 'Senha é obrigatória.';
        if ((value as string).length < 8) return 'A senha deve ter pelo menos 8 caracteres.';
        if (!/[A-Z]/.test(value as string)) return 'Deve conter uma letra maiúscula.';
        if (!/[a-z]/.test(value as string)) return 'Deve conter uma letra minúscula.';
        if (!/[0-9]/.test(value as string)) return 'Deve conter um número.';
        if (!/[^A-Za-z0-9]/.test(value as string)) return 'Deve conter um caractere especial.';
        break;
      case 'confirmPassword':
        if (!value) return 'Confirmação de senha é obrigatória.';
        if (value !== formData.password) return 'As senhas não coincidem.';
        break;
      case 'termsAccepted':
        if (!value) return 'Você deve aceitar os termos para continuar.';
        break;
      default:
        return undefined;
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target as unknown as { name: keyof FormData; value: string; type: string; checked: boolean};
    const fieldValue = type === 'checkbox' ? checked : value;
    const error = validateField(name, fieldValue);
    setErrors(prev => ({ ...prev, [name]: error }));
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target as unknown as { name: keyof FormData; value: string; type: string; checked: boolean};
    const newValue = type === 'checkbox' ? checked : value;
    
    setFormData(prev => {
        const newFormData = { ...prev, [name]: newValue };

        // Re-validate confirmPassword if password changes
        if (name === 'password' && newFormData.confirmPassword) {
            const confirmError = validateField('confirmPassword', newFormData.confirmPassword);
            setErrors(prevErrors => ({ ...prevErrors, confirmPassword: confirmError }));
        }
        return newFormData;
    });
    
    // Clear error on input
    if (errors[name]) {
        const error = validateField(name, newValue);
        setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionError(null);
    const newErrors: FormErrors = {};
    Object.keys(formData).forEach(key => {
        const error = validateField(key as keyof FormData, formData[key as keyof FormData]);
        if (error) {
            newErrors[key as keyof FormErrors] = error;
        }
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setIsLoading(true);
      
      const { data, error } = await authService.signUp({
          email: formData.email,
          password: formData.password,
          options: {
              data: {
                  full_name: formData.fullName,
                  // username: formData.username // Supabase padrão não tem username, isso é salvo em user_metadata
              }
          }
      });
      
      setIsLoading(false);

      if (error) {
          if (error.message.includes('User already registered') || error.message.includes('E-mail já cadastrado')) {
            setSubmissionError('Este e-mail já está cadastrado.');
          } else {
            setSubmissionError('Ocorreu um erro ao criar a conta. Tente novamente.');
          }
          return;
      }

      if (data.user) {
          setIsSuccess(true);
      }
    }
  };

  const passwordCriteria = useMemo(() => [
      { label: 'Pelo menos 8 caracteres', satisfied: formData.password.length >= 8 },
      { label: 'Uma letra maiúscula', satisfied: /[A-Z]/.test(formData.password) },
      { label: 'Uma letra minúscula', satisfied: /[a-z]/.test(formData.password) },
      { label: 'Um número', satisfied: /[0-9]/.test(formData.password) },
      { label: 'Um caractere especial', satisfied: /[^A-Za-z0-9]/.test(formData.password) },
  ], [formData.password]);
  
  if (isSuccess) {
    return (
      <div className="relative z-20">
        <Card>
          <div className="text-center py-8">
            {/* FIX: Used CheckCircle icon from lucide-react. */}
            <CheckCircle className="w-20 h-20 mx-auto text-green-400" />
            <h1 className="text-4xl font-black text-white tracking-wide mt-6">
              Conta Criada!
            </h1>
            <p className="text-gray-400 mt-2 text-sm max-w-sm mx-auto">
              Para apps reais com Supabase, um e-mail de confirmação seria enviado. No modo de teste, sua conta já está ativa.
            </p>
            <Button onClick={onToggleView} className="mt-8 w-full max-w-xs">
              IR PARA O LOGIN
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="relative z-20">
      <Card>
        <div className="text-center">
          <h1 className="text-4xl font-black text-white tracking-wide">
            Criar Conta
          </h1>
          <p className="text-gray-400 mt-2 text-sm">Junte-se à nossa galáxia</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8" noValidate>
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-8">
              <Input
                id="username"
                name="username"
                type="text"
                label="Nome de usuário"
                value={formData.username}
                onChange={handleChange}
                onBlur={handleBlur}
                icon={<User className="w-5 h-5" />}
                error={errors.username}
                autoComplete="username"
              />
              <Input
                id="fullName"
                name="fullName"
                type="text"
                label="Nome completo"
                value={formData.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                icon={<User className="w-5 h-5" />}
                error={errors.fullName}
                autoComplete="name"
              />
          </div>
          <div className="mt-6">
            <Input
              id="email-register"
              name="email"
              type="email"
              label="E-mail"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              // FIX: Used Mail icon from lucide-react and added styling.
              icon={<Mail className="w-5 h-5" />}
              error={errors.email}
              autoComplete="email"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-8 mt-6">
            <div className="relative">
              <Input
                id="password-register"
                name="password"
                type={showPassword ? 'text' : 'password'}
                label="Senha"
                value={formData.password}
                onChange={handleChange}
                onBlur={handleBlur}
                // FIX: Used Lock icon from lucide-react and added styling.
                icon={<Lock className="w-5 h-5" />}
                error={errors.password}
                autoComplete="new-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[18px] text-gray-400 hover:text-white transition-colors"
                aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              >
                {/* FIX: Used Eye/EyeOff icons from lucide-react and added styling. */}
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            <div className="relative">
              <Input
                id="confirm-password"
                name="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                label="Confirmar Senha"
                value={formData.confirmPassword}
                onChange={handleChange}
                onBlur={handleBlur}
                // FIX: Used Lock icon from lucide-react and added styling.
                icon={<Lock className="w-5 h-5" />}
                error={errors.confirmPassword}
                autoComplete="new-password"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-[18px] text-gray-400 hover:text-white transition-colors"
                aria-label={showConfirmPassword ? 'Ocultar senha' : 'Mostrar senha'}
              >
                {/* FIX: Used Eye/EyeOff icons from lucide-react and added styling. */}
                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          
          {formData.password && (
            <div className="mt-4 md:col-span-2">
                 <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-xs">
                    {passwordCriteria.map((item) => (
                        <li key={item.label} className={`flex items-center transition-colors duration-300 ${item.satisfied ? 'text-green-400' : 'text-gray-500'}`}>
                            {/* FIX: Used CheckCircle/Circle icons from lucide-react. */}
                            {item.satisfied ? <CheckCircle className="w-3.5 h-3.5 mr-2 flex-shrink-0"/> : <Circle className="w-3.5 h-3.5 mr-2 flex-shrink-0"/>}
                            {item.label}
                        </li>
                    ))}
                </ul>
            </div>
          )}

          <div className="mt-6">
            <Checkbox
              id="terms"
              name="termsAccepted"
              checked={formData.termsAccepted}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.termsAccepted}
            >
              Eu li e concordo com os{' '}
              <a href="#" className="font-medium text-white hover:underline transition-colors">
                  Termos de Uso
              </a>{' '}
              e a{' '}
              <a href="#" className="font-medium text-white hover:underline transition-colors">
                  Política de Privacidade
              </a>
              .
            </Checkbox>
          </div>

          <Button type="submit" isLoading={isLoading} className="w-full mt-8">
            CRIAR CONTA
          </Button>
          
          {submissionError && (
            <p className="mt-4 text-center text-sm text-red-400">{submissionError}</p>
          )}
        </form>

        <p className="text-center text-sm text-gray-400 mt-8">
            Já tem uma conta?{' '}
            <button onClick={onToggleView} className="font-medium text-gray-400 hover:text-white transition-colors underline">
                Entre aqui
            </button>
        </p>
      </Card>
    </div>
  );
};

export default RegistrationScreen;