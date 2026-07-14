import Link from "next/link"
import { BookOpen, GraduationCap, LayoutDashboard, LogOut, Menu, Settings, UserRound } from "lucide-react"
import { logout } from "@/app/auth/actions"
import type { Profile } from "@/lib/types"

const roleLabel = { admin: "Administración", profesor: "Profesor", estudiante: "Estudiante" }

export function DashboardShell({ profile, children }: { profile: Profile; children: React.ReactNode }) {
  return <div className="min-h-screen bg-background md:flex">
    <aside className="hidden w-72 shrink-0 flex-col border-r border-border bg-primary p-6 text-primary-foreground md:flex">
      <Link href="/dashboard" className="flex items-center gap-3 font-semibold"><span className="flex size-10 items-center justify-center rounded-xl bg-primary-foreground text-primary">RH</span><span>Business School</span></Link>
      <nav aria-label="Navegación principal" className="mt-12 flex flex-col gap-2 text-sm">
        <Link href="/dashboard" className="flex items-center gap-3 rounded-xl bg-primary-foreground/10 px-4 py-3 font-medium"><LayoutDashboard className="size-5" /> Resumen</Link>
        {profile.role === "admin" && <Link href="/dashboard/matriculas" className="flex items-center gap-3 rounded-xl px-4 py-3 text-primary-foreground/70 hover:bg-primary-foreground/10 hover:text-primary-foreground"><GraduationCap className="size-5" /> Matrículas</Link>}
        <span className="flex items-center gap-3 rounded-xl px-4 py-3 text-primary-foreground/45"><BookOpen className="size-5" /> Programas</span>
        <span className="flex items-center gap-3 rounded-xl px-4 py-3 text-primary-foreground/45"><Settings className="size-5" /> Configuración</span>
      </nav>
      <div className="mt-auto flex flex-col gap-4 border-t border-primary-foreground/15 pt-6"><div className="flex items-center gap-3"><span className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10"><UserRound className="size-5" /></span><div className="min-w-0"><p className="truncate text-sm font-semibold">{profile.nombre_completo || "Mi perfil"}</p><p className="text-xs text-primary-foreground/60">{roleLabel[profile.role]}</p></div></div><form action={logout}><button className="flex items-center gap-2 text-sm text-primary-foreground/70 hover:text-primary-foreground"><LogOut className="size-4" /> Cerrar sesión</button></form></div>
    </aside>
    <div className="min-w-0 flex-1"><header className="flex h-18 items-center justify-between border-b border-border bg-card px-5 md:px-8"><div className="flex items-center gap-3"><Menu className="size-5 md:hidden" /><div><p className="text-xs font-semibold uppercase tracking-wider text-accent">Campus digital</p><p className="text-sm text-muted-foreground">{roleLabel[profile.role]}</p></div></div><span className="rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold text-secondary-foreground">Periodo 2026</span></header><div className="p-5 md:p-8 lg:p-10">{children}</div></div>
  </div>
}
