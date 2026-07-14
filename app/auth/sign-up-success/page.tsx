import Link from "next/link"
import { MailCheck } from "lucide-react"

export default function SignUpSuccessPage() {
  return <main className="flex min-h-screen items-center justify-center bg-background p-6"><section className="flex max-w-lg flex-col items-center gap-5 rounded-3xl border border-border bg-card p-10 text-center shadow-sm"><span className="flex size-16 items-center justify-center rounded-2xl bg-accent/15 text-accent"><MailCheck className="size-8" /></span><h1 className="font-serif text-4xl font-semibold">Revisa tu correo</h1><p className="text-pretty leading-relaxed text-muted-foreground">Enviamos un enlace de confirmación. Ábrelo para activar tu cuenta y acceder al campus.</p><Link href="/auth/login" className="rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground">Volver al acceso</Link></section></main>
}
