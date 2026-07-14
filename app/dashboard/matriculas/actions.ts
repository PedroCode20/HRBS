"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"
import { requireRole } from "@/lib/auth"

const schema = z.object({ estudiante_id: z.string().uuid(), programa_id: z.string().uuid(), periodo_id: z.string().uuid(), notas: z.string().trim().max(500).optional() })

export async function createEnrollment(formData: FormData) {
  const { profile, supabase } = await requireRole("admin")
  const parsed = schema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) redirect("/dashboard/matriculas?error=Revisa%20los%20campos")
  const { error } = await supabase.from("matriculas").insert({ ...parsed.data, notas: parsed.data.notas || null, estado: "activa", created_by: profile.id })
  if (error) {
    const message = error.code === "23505" ? "El estudiante ya está matriculado en ese programa y periodo" : "No fue posible crear la matrícula"
    redirect(`/dashboard/matriculas?error=${encodeURIComponent(message)}`)
  }
  revalidatePath("/dashboard")
  redirect("/dashboard/matriculas?success=Matrícula%20creada%20correctamente")
}
