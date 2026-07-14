"use server"

import { redirect } from "next/navigation"
import { z } from "zod"
import { createClient } from "@/lib/supabase/server"

const credentials = z.object({ email: z.string().email(), password: z.string().min(8) })

export async function login(formData: FormData) {
  const parsed = credentials.safeParse(Object.fromEntries(formData))
  if (!parsed.success) redirect("/auth/login?error=Datos%20inválidos")
  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword(parsed.data)
  if (error) redirect("/auth/login?error=Correo%20o%20contraseña%20incorrectos")
  redirect("/dashboard")
}

export async function signup(formData: FormData) {
  const parsed = credentials.extend({ nombre: z.string().trim().min(3).max(100) }).safeParse(Object.fromEntries(formData))
  if (!parsed.success) redirect("/auth/sign-up?error=Revisa%20los%20datos%20ingresados")
  const supabase = await createClient()
  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      emailRedirectTo: process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ?? `${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/auth/callback`,
      data: { nombre_completo: parsed.data.nombre },
    },
  })
  if (error) redirect(`/auth/sign-up?error=${encodeURIComponent(error.message)}`)
  redirect("/auth/sign-up-success")
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect("/auth/login")
}
