import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 1;
const supabaseAnonKey = 1;
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

