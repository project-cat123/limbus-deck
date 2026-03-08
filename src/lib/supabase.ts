import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string

export const supabase = createClient(url, key)

export type Database = {
  public: {
    Tables: {
      owned_personas: {
        Row: { id: string; user_id: string; prisoner_name: string; persona_name: string }
        Insert: Omit<Database['public']['Tables']['owned_personas']['Row'], 'id'>
        Update: Partial<Database['public']['Tables']['owned_personas']['Insert']>
      }
      decks: {
        Row: { id: string; user_id: string; name: string; order_index: number; created_at: string }
        Insert: Omit<Database['public']['Tables']['decks']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['decks']['Insert']>
      }
      deck_slots: {
        Row: { id: string; deck_id: string; prisoner_name: string; persona_name: string | null }
        Insert: Omit<Database['public']['Tables']['deck_slots']['Row'], 'id'>
        Update: Partial<Database['public']['Tables']['deck_slots']['Insert']>
      }
    }
  }
}
