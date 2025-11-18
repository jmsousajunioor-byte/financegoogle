import React, { useState, useEffect } from 'react';
import LoginScreen from './components/LoginScreen';
import RegistrationScreen from './components/RegistrationScreen';
import ParticleBackground from './components/ParticleBackground';
import authService from './services/authService';
import type { Session } from '@supabase/supabase-js';
import { isSupabaseConfigured } from './services/config';
import AppLayout from './layouts/AppLayout';
import DashboardPage from './pages/DashboardPage';
import TransactionsPage from './pages/TransactionsPage';
import AccountsPage from './pages/AccountsPage';
import CreditCardsPage from './pages/CreditCardsPage';
import BudgetsPage from './pages/BudgetsPage';
import GoalsPage from './pages/GoalsPage';
import ReportsPage from './pages/ReportsPage';
import CalculatorsPage from './pages/CalculatorsPage';
import SettingsPage from './pages/SettingsPage';

const routes: { [key: string]: React.ComponentType } = {
  '/dashboard': DashboardPage,
  '/transactions': TransactionsPage,
  '/accounts': AccountsPage,
  '/cards': CreditCardsPage,
  '/budgets': BudgetsPage,
  '/goals': GoalsPage,
  '/reports': ReportsPage,
  '/calculators': CalculatorsPage,
  '/settings': SettingsPage,
};

const App: React.FC = () => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [session, setSession] = useState<Session | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [route, setRoute] = useState(window.location.hash.substring(1) || '/dashboard');

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash.substring(1) || '/dashboard');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);
  
  useEffect(() => {
    authService.getSession().then(({ data: { session } }) => {
      setSession(session);
      setIsReady(true);
      if (!session) {
        window.location.hash = '';
      }
    });

    const { subscription } = authService.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session && window.location.hash === '') {
        window.location.hash = '/dashboard';
      }
    });

    return () => {
      if (subscription) {
        subscription.unsubscribe();
      }
    };
  }, []);

  const toggleView = () => {
    setIsLoginView(!isLoginView);
  };

  const SupabaseNotConfiguredMessage = () => (
    <div className="relative z-20 text-white text-center bg-red-900/50 border border-red-500 p-8 rounded-2xl max-w-lg">
        <h1 className="text-2xl font-bold">Configuração do Supabase necessária</h1>
        <p className="mt-4 text-red-200">
            Você está tentando usar o Supabase, mas precisa configurar sua <strong>Supabase URL</strong> e <strong>Anon Key</strong> no arquivo <code>services/supabaseClient.ts</code> para que a autenticação funcione.
        </p>
         <p className="mt-4 text-gray-300">
            Para desenvolver localmente, mude a variável <code>USE_MOCK_API</code> para <code>true</code> no arquivo <code>services/config.ts</code>.
        </p>
    </div>
  );
  
  if (!isReady) {
      return (
         <main className="relative min-h-screen w-full overflow-hidden bg-gray-950 flex items-center justify-center p-4">
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-gray-900 via-gray-950 to-black opacity-80"></div>
            <ParticleBackground />
            <div className="text-white text-2xl font-bold z-10">Carregando...</div>
         </main>
      );
  }

  if (!isSupabaseConfigured) {
    return (
      <main className="relative min-h-screen w-full overflow-hidden bg-gray-950 flex items-center justify-center p-4">
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-gray-900 via-gray-950 to-black opacity-80"></div>
        <ParticleBackground />
        <SupabaseNotConfiguredMessage />
      </main>
    );
  }

  if (session) {
    const PageComponent = routes[route] || DashboardPage;
    return (
      <AppLayout user={session.user} route={route}>
        <PageComponent />
      </AppLayout>
    );
  }

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-gray-950 flex items-center justify-center p-4">
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-gray-900 via-gray-950 to-black opacity-80"></div>
      <ParticleBackground />
      {isLoginView ? (
        <LoginScreen onToggleView={toggleView} authService={authService} />
      ) : (
        <RegistrationScreen onToggleView={toggleView} authService={authService} />
      )}
    </main>
  );
};

export default App;