import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import type { AppRole, Profile } from "@/lib/types"

export async function getViewer() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/auth/login")
  const { data: profile } = await supabase.from("profiles").select("id, nombre_completo, role, telefono").eq("id", user.id).single()
  if (!profile) redirect("/auth/error")
  return { user, profile: profile as Profile, supabase }
}

export async function requireRole(role: AppRole) {
  const viewer = await getViewer()
  if (viewer.profile.role !== role) redirect("/dashboard")
  return viewer
}
