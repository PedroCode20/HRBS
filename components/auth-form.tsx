import Link from "next/link"
import { ArrowRight, LockKeyhole, ShieldCheck } from "lucide-react"
import { login, signup } from "@/app/auth/actions"

export function AuthForm({ mode, error, confirmed }: { mode: "login" | "signup"; error?: string; confirmed?: boolean }) {
  const isLogin = mode === "login"
  return (
    <main className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-6xl overflow-hidden rounded-3xl border border-border bg-card shadow-sm md:min-h-[calc(100vh-4rem)]">
        <section className="hidden w-5/12 flex-col justify-between bg-primary p-10 text-primary-foreground md:flex">
          <div className="flex items-center gap-3 font-semibold"><span className="flex size-10 items-center justify-center rounded-xl bg-primary-foreground text-primary">RH</span><span>Business School</span></div>
          <div className="flex flex-col gap-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">Campus digital</p>
            <h1 className="max-w-sm text-balance font-serif text-5xl font-semibold leading-tight">Aprender para dirigir el futuro.</h1>
            <p className="max-w-sm text-pretty leading-relaxed text-primary-foreground/75">Tu espacio académico para gestionar programas, acompañar el progreso y transformar conocimiento en liderazgo.</p>
          </div>
          <div className="flex items-center gap-3 text-sm text-primary-foreground/70"><ShieldCheck className="size-5" /> Acceso protegido por Supabase</div>
        </section>
        <section className="flex flex-1 items-center justify-center p-6 md:p-12">
          <div className="flex w-full max-w-md flex-col gap-8">
            <div className="flex items-center gap-3 font-semibold md:hidden"><span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">RH</span><span>Business School</span></div>
            <div className="flex flex-col gap-2"><p className="text-sm font-semibold text-accent">Portal académico</p><h2 className="text-balance font-serif text-4xl font-semibold">{isLogin ? "Bienvenido de nuevo" : "Crea tu cuenta"}</h2><p className="text-muted-foreground">{isLogin ? "Ingresa tus credenciales para continuar." : "Regístrate como estudiante para comenzar."}</p></div>
            {confirmed && <div role="status" className="rounded-xl border border-primary/20 bg-primary/10 p-3 text-sm text-primary">Correo confirmado. Ya puedes iniciar sesión.</div>}
            {error && <div role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">{error}</div>}
            <form action={isLogin ? login : signup} className="flex flex-col gap-5">
              {!isLogin && <label className="flex flex-col gap-2 text-sm font-medium">Nombre completo<input name="nombre" autoComplete="name" required minLength={3} className="h-12 rounded-xl border border-input bg-background px-4 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20" placeholder="Ana Martínez" /></label>}
              <label className="flex flex-col gap-2 text-sm font-medium">Correo institucional<input name="email" type="email" autoComplete="email" required className="h-12 rounded-xl border border-input bg-background px-4 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20" placeholder="nombre@correo.com" /></label>
              <label className="flex flex-col gap-2 text-sm font-medium">Contraseña<input name="password" type="password" autoComplete={isLogin ? "current-password" : "new-password"} required minLength={8} className="h-12 rounded-xl border border-input bg-background px-4 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20" placeholder="Mínimo 8 caracteres" /></label>
              <button className="flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 font-semibold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><LockKeyhole className="size-4" />{isLogin ? "Iniciar sesión" : "Crear cuenta"}<ArrowRight className="size-4" /></button>
            </form>
            <p className="text-center text-sm text-muted-foreground">{isLogin ? "¿Aún no tienes cuenta?" : "¿Ya tienes cuenta?"} <Link className="font-semibold text-primary underline-offset-4 hover:underline" href={isLogin ? "/auth/sign-up" : "/auth/login"}>{isLogin ? "Regístrate" : "Inicia sesión"}</Link></p>
          </div>
        </section>
      </div>
    </main>
  )
}
