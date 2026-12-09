import { createClient } from 'npm:@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

function jsonResponse(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
}

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  if (request.method !== 'POST') {
    return jsonResponse({ error: 'Metode request tidak didukung.' }, 405)
  }

  try {
    const { email: rawEmail } = await request.json()
    const email = String(rawEmail ?? '').trim().toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResponse({ error: 'Alamat email tidak valid.' }, 400)
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')
    const serviceRoleKey = Deno.env.get('ADMIN_SUPABASE_SECRET_KEY')
    const anonKey = Deno.env.get('SUPABASE_ANON_KEY')
    if (!supabaseUrl || !serviceRoleKey || !anonKey) {
      throw new Error('Konfigurasi Supabase Edge Function belum lengkap.')
    }

    const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey)
    const { data: admin, error: whitelistError } = await supabaseAdmin
      .from('admin_whitelist')
      .select('email')
      .eq('email', email)
      .maybeSingle()

    if (whitelistError) throw whitelistError
    if (!admin) {
      return jsonResponse({ error: 'Email ini tidak terdaftar sebagai admin.' }, 403)
    }

    const supabaseAuth = createClient(supabaseUrl, anonKey, {
      auth: {
        autoRefreshToken: false,
        detectSessionInUrl: false,
        persistSession: false,
      },
    })
    const { error: sendError } = await supabaseAuth.auth.signInWithOtp({
      email,
      options: { shouldCreateUser: false },
    })

    if (sendError) throw sendError

    return jsonResponse({ success: true })
  } catch (error) {
    console.error('Admin email OTP error:', error)
    return jsonResponse({ error: 'Terjadi kesalahan saat meminta kode OTP.' }, 500)
  }
})
