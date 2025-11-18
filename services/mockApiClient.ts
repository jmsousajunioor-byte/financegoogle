import { IAuthService } from './authService';
// FIX: Import credential types to explicitly type method parameters.
import type { User, Session, AuthError, SignUpWithPasswordCredentials, SignInWithPasswordCredentials } from '@supabase/supabase-js';

// --- Simulação de Banco de Dados em Memória ---
let users: any[] = [];
let currentSession: Session | null = null;
let listeners: ((event: string, session: Session | null) => void)[] = [];

// Tenta carregar a sessão do sessionStorage ao iniciar
try {
    const savedSession = sessionStorage.getItem('mockSession');
    if (savedSession) {
        currentSession = JSON.parse(savedSession);
    }
} catch (e) {
    console.error("Falha ao carregar mock session", e);
    currentSession = null;
}

const notifyListeners = (event: string, session: Session | null) => {
    listeners.forEach(listener => listener(event, session));
};

// FIX: Re-implemented to create a proper mock AuthError that is an instance of Error and includes the required `__isAuthError` property to conform to the AuthError type.
const createMockError = (message: string): AuthError => {
    const error = new Error(message) as any;
    error.name = 'AuthApiError';
    error.status = 400;
    error.code = 'mock_auth_error';
    error.__isAuthError = true;
    return error;
};

// --- Implementação do Cliente Mock ---
// Este objeto simula a API do Supabase Auth.
export const mockApiClient: IAuthService = {
    // FIX: Added type guard to handle the union type of credentials, as the app only uses email.
    async signUp(credentials: SignUpWithPasswordCredentials) {
        if (!('email' in credentials)) {
            return {
                data: { user: null, session: null },
                error: createMockError('Only email sign up is supported in mock client.'),
            };
        }
        const { email, password, options } = credentials;

        if (users.find(u => u.email === email)) {
            return {
                data: { user: null, session: null },
                error: createMockError('E-mail já cadastrado'),
            };
        }

        const newUser: User = {
            id: `mock-id-${Date.now()}`,
            app_metadata: {},
            // FIX: Cast `options.data` to access `full_name` property.
            user_metadata: { full_name: (options?.data as any)?.full_name || '' },
            aud: 'authenticated',
            created_at: new Date().toISOString(),
            email: email,
            phone: '',
        };

        users.push({ ...newUser, password }); // NOTA: Em um app real, NUNCA armazene senhas em texto plano.

        console.log('Usuário registrado (Mock):', newUser);
        console.log('Banco de dados de usuários (Mock):', users);
        
        return {
            data: { user: newUser, session: null },
            error: null,
        };
    },

    // FIX: Added type guard to handle the union type of credentials, as the app only uses email.
    async signIn(credentials: SignInWithPasswordCredentials) {
        if (!('email' in credentials)) {
            return {
                data: { user: null, session: null },
                error: createMockError('Only email sign in is supported in mock client.'),
            };
        }
        const { email, password } = credentials;
        const user = users.find(u => u.email === email && u.password === password);

        if (!user) {
            return {
                data: { user: null, session: null },
                error: createMockError('Invalid login credentials'),
            };
        }

        // Remove a senha antes de criar a sessão
        const userForSession = { ...user };
        delete userForSession.password;

        const session: Session = {
            access_token: `mock-access-token-${Date.now()}`,
            token_type: 'bearer',
            user: userForSession,
            expires_in: 3600,
            expires_at: Math.floor(Date.now() / 1000) + 3600,
            refresh_token: `mock-refresh-token-${Date.now()}`,
        };

        currentSession = session;
        sessionStorage.setItem('mockSession', JSON.stringify(session));
        notifyListeners('SIGNED_IN', session);

        return {
            data: { user: user, session: session },
            error: null,
        };
    },

    async signOut() {
        currentSession = null;
        sessionStorage.removeItem('mockSession');
        notifyListeners('SIGNED_OUT', null);
        return { error: null };
    },

    async getSession() {
        return {
            data: { session: currentSession },
            error: null,
        };
    },

    onAuthStateChange(callback) {
        listeners.push(callback);
        
        return {
            subscription: {
                unsubscribe: () => {
                    listeners = listeners.filter(l => l !== callback);
                },
            },
        };
    },
};