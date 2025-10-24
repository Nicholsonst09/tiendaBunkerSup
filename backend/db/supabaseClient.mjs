// modulos/supabaseAdminClient.mjs
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv'

dotenv.config()

const supabaseUrl = process.env.SUPABASE_URL ;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY ;

if (!supabaseUrl || !supabaseAnonKey) {
    console.error('ERROR: faltan las variables públicas de Supabase (URL o ANON_KEY)');
}

export const supabase = createClient(supabaseUrl, supabaseServiceRoleKey);