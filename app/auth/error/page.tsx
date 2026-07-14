import Link from "next/link"
import { CircleAlert } from "lucide-react"

export default function AuthErrorPage() {
  return <main className="flex min-h-screen items-center justify-center bg-background p-6"><section className="flex max-w-lg flex-col items-center gap-5 rounded-3xl border border-border bg-card p-10 text-center"><CircleAlert className="size-12 text-destructive" /><h1 className="font-serif text-4xl font-semibold">No pudimos completar el acceso</h1><p className="text-muted-foreground">El enlace puede haber expirado o tu perfil no está disponible. Intenta iniciar sesión nuevamente.</p><Link href="/auth/login" className="rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground">Ir al acceso</Link></section></main>
}
