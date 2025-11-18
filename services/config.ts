/**
 * Arquivo de Configuração da API
 * 
 * Altere a variável `USE_MOCK_API` para alternar entre o backend local (mock)
 * e o backend real (Supabase).
 * 
 * - `true`: Usa o mock client. Ideal para desenvolvimento offline e testes.
 *            Os dados são armazenados em memória e perdidos ao recarregar a página.
 * 
 * - `false`: Usa o Supabase client. Conecta-se ao seu projeto Supabase real.
 *             Requer que as credenciais em `supabaseClient.ts` estejam corretas.
 */
export const USE_MOCK_API = true;

// --- Verificação de configuração do Supabase ---
// Não altere estas linhas. Elas verificam se as credenciais padrão do Supabase foram alteradas.

const defaultSupabaseUrl = 'https://qchishnkanacjqbdysyo.supabase.co';
// FIX: Corrected typo in the default anon key to match the one in supabaseClient.ts.
const defaultSupabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFjaGlzaG5rYW5hY2pxYmR5c3lvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0Mjc1MTUsImV4cCI6MjA3OTAwMzUxNX0._dScTiDazx5Q4UcZGJt0XvDtKSbL0GRWNL3_adhCDus';

import { supabaseUrl, supabaseAnonKey } from './supabaseClient';

// Esta variável será `false` apenas se `USE_MOCK_API` for `false` E as chaves do Supabase não tiverem sido alteradas.
export const isSupabaseConfigured = USE_MOCK_API || (supabaseUrl !== defaultSupabaseUrl && supabaseAnonKey !== defaultSupabaseAnonKey);