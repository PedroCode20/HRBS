import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl
  const code = searchParams.get("code")
  const next = searchParams.get("next") ?? "/dashboard"
  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) return NextResponse.redirect(`${origin}${next}`)

    // The email can be confirmed even when the preview redirect cannot retain
    // the PKCE verifier cookie. In that case, let the user sign in normally.
    return NextResponse.redirect(`${origin}/auth/login?confirmed=true`)
  }
  return NextResponse.redirect(`${origin}/auth/error`)
}
