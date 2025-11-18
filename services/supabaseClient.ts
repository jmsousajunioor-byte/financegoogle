import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { IAuthService } from './authService';

// --- Configuração do Supabase Client ---
// IMPORTANTE: Substitua pelas URL e chave anônima do seu projeto Supabase.
// Estas são as credenciais que serão usadas quando `USE_MOCK_API` em `config.ts` for `false`.
export const supabaseUrl = 'https://qchishnkanacjqbdysyo.supabase.co';
export const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFjaGlzaG5rYW5hY2pxYmR5c3lvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0Mjc1MTUsImV4cCI6MjA3OTAwMzUxNX0._dScTiDazx5Q4UcZGJt0XvDtKSbL0GRWNL3_adhCDus';

const supabase: SupabaseClient = createClient(supabaseUrl, supabaseAnonKey);

// --- Implementação do Serviço de Autenticação com Supabase ---
// Este objeto "embrulha" as chamadas do Supabase para corresponder à nossa interface `IAuthService`.

export const supabaseClient: IAuthService = {
  signIn: (credentials) => supabase.auth.signInWithPassword(credentials),
  
  signUp: (credentials) => supabase.auth.signUp(credentials),
  
  signOut: () => supabase.auth.signOut(),

  getSession: () => supabase.auth.getSession(),
  
  onAuthStateChange: (callback) => {
    const { data } = supabase.auth.onAuthStateChange(callback);
    return data;
  }
};
