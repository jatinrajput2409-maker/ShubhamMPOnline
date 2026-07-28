import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 
  import.meta.env.VITE_SUPABASE_URL || 
  import.meta.env.NEXT_PUBLIC_SUPABASE_URL || 
  'https://fuikllizvjbobdndgtwp.supabase.co';

const supabaseAnonKey = 
  import.meta.env.VITE_SUPABASE_ANON_KEY || 
  import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || 
  'sb_publishable_Yd6KFLf9dJB9VVAx0VzfYw_lhyiIyXE';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default supabase;
