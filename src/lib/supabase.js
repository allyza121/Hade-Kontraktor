
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Create a safe client that warns if config is missing but doesn't crash the app immediately
export const supabase = (supabaseUrl && supabaseKey)
    ? createClient(supabaseUrl, supabaseKey)
    : {
        from: () => ({
            insert: () => Promise.resolve({ error: { message: "Supabase not configured. Check .env file." } }),
            select: () => Promise.resolve({ error: { message: "Supabase not configured. Check .env file." } })
        })
    }
