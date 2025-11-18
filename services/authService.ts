import { USE_MOCK_API } from './config';
import { supabaseClient } from './supabaseClient';
import { mockApiClient } from './mockApiClient';
import type { SupabaseClient, User, Session, AuthError, SignInWithPasswordCredentials, SignUpWithPasswordCredentials } from '@supabase/supabase-js';

// --- Definição da Interface do Serviço de Autenticação ---
// Isso garante que tanto o mock quanto o cliente real do Supabase
// tenham os mesmos métodos e retornem os mesmos tipos de dados.

export interface IAuthService {
    signIn(credentials: SignInWithPasswordCredentials): Promise<{ data: { user: User | null; session: Session | null; }; error: AuthError | null; }>;
    signUp(credentials: SignUpWithPasswordCredentials): Promise<{ data: { user: User | null; session: Session | null; }; error: AuthError | null; }>;
    signOut(): Promise<{ error: AuthError | null; }>;
    getSession(): Promise<{ data: { session: Session | null; }; error: AuthError | null; }>;
    onAuthStateChange(callback: (event: string, session: Session | null) => void): {
        subscription: {
            unsubscribe: () => void;
        };
    };
}

// --- Seleção do Cliente ---
// O `authService` exportado será o mock ou o cliente real do Supabase
// dependendo da configuração em `services/config.ts`.

const authService: IAuthService = USE_MOCK_API ? mockApiClient : supabaseClient;

export default authService;
