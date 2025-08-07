// Supabase configuration and connection test
import { supabase } from './supabase'

export async function testSupabaseConnection() {
  try {
    // Test basic connection
    const { data, error } = await supabase
      .from('user_profiles')
      .select('count')
      .limit(1)

    if (error && error.message.includes('relation "user_profiles" does not exist')) {
      return {
        connected: true,
        tablesExist: false,
        message: 'Connected to Supabase but tables not created. Run SQL scripts.',
        error: null
      }
    }

    if (error) {
      return {
        connected: false,
        tablesExist: false,
        message: 'Failed to connect to Supabase',
        error: error.message
      }
    }

    return {
      connected: true,
      tablesExist: true,
      message: 'Successfully connected to Supabase with all tables',
      error: null
    }

  } catch (error: any) {
    return {
      connected: false,
      tablesExist: false,
      message: 'Connection test failed',
      error: error.message
    }
  }
}

export function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  return {
    url,
    anonKey,
    isConfigured: !!(url && anonKey),
    projectId: url?.split('//')[1]?.split('.')[0] || 'not-configured'
  }
}

// Helper to validate Supabase URL format
export function validateSupabaseUrl(url: string): boolean {
  const supabaseUrlPattern = /^https:\/\/[a-z0-9]+\.supabase\.co$/
  return supabaseUrlPattern.test(url)
}

// Helper to validate Supabase key format
export function validateSupabaseKey(key: string): boolean {
  // Supabase keys are JWT tokens starting with eyJ
  return key.startsWith('eyJ') && key.length > 100
}
