import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// Called daily by Vercel Cron (see vercel.json) so the free Supabase project
// never sits idle long enough to be auto-paused.
export const dynamic = 'force-dynamic'

export async function GET() {
  const { count, error } = await supabase
    .from('invoices')
    .select('id', { count: 'exact', head: true })

  if (error) {
    return NextResponse.json({ ok: false, error: error.message }, { status: 500 })
  }
  return NextResponse.json({ ok: true, invoices: count, at: new Date().toISOString() })
}
