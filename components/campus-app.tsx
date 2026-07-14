"use client"

import { useState } from "react"
import Image from "next/image"
import { toast } from "sonner"
import {
  IconBell, IconBook, IconBriefcase, IconChalkboard, IconChartBar, IconCheck,
  IconChevronRight, IconClock, IconCurrencyDollar, IconDownload, IconFileText,
  IconLayoutDashboard, IconPlayerPlay, IconSchool, IconSettings, IconTrendingUp,
  IconUsers, IconVideo,
} from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const roles = [
  { id: "admin", label: "Administrador", icon: IconLayoutDashboard },
  { id: "profesor", label: "Profesor", icon: IconChalkboard },
  { id: "estudiante", label: "Estudiante", icon: IconSchool },
] as const
type Role = typeof roles[number]["id"]

const students = [
  ["Valentina Morales", "Gestión", "Black Belt", "Al día"],
  ["Mateo Ramírez", "Liderazgo", "Scrum Master", "Al día"],
  ["Camila Andrade", "Finanzas", "Product Owner", "Pendiente"],
  ["Santiago Torres", "Gestión", "Lean Six Sigma", "Al día"],
  ["Daniela Salazar", "Liderazgo", "Agile Coach", "Pendiente"],
]
const grades = [
  { name: "Valentina Morales", values: [92, 88, 95], attendance: "9/10" },
  { name: "Mateo Ramírez", values: [84, 81, 87], attendance: "8/10" },
  { name: "Camila Andrade", values: [96, 94, 91], attendance: "10/10" },
  { name: "Santiago Torres", values: [79, 86, 82], attendance: "8/10" },
]
const chapters = [["00:00", "Principios de Scrum"], ["12:40", "Roles y responsabilidades"], ["28:10", "Planificación del sprint"], ["44:00", "Retrospectiva efectiva"]]

function LiveBadge({ dark = false }: { dark?: boolean }) {
  return <span className={cn("inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-medium", dark ? "bg-background/85 text-foreground" : "bg-live/10 text-live")}><span className="live-dot size-1.5 rounded-full bg-current" />En curso</span>
}

function Sidebar({ role, setRole }: { role: Role; setRole: (role: Role) => void }) {
  const nav = [[IconLayoutDashboard,"Inicio"],[IconUsers,"Estudiantes"],[IconChalkboard,"Aulas virtuales"],[IconChartBar,"Reportes"],[IconBriefcase,"Cartera"]] as const
  return <aside className="hidden min-h-screen w-[230px] shrink-0 flex-col border-r border-border bg-card px-4 py-5 lg:flex">
    <div className="flex items-center gap-3 px-1"><div className="brand-gradient grid size-10 place-items-center rounded-xl text-xl font-bold text-background">R</div><div><p className="font-heading text-sm font-bold">RH Business School</p><p className="text-xs text-muted-foreground">Campus virtual</p></div></div>
    <div className="mt-7 flex flex-col gap-1 rounded-xl bg-background p-1" aria-label="Cambiar rol">{roles.map(({id,label,icon:Icon}) => <button key={id} onClick={() => setRole(id)} className={cn("flex items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-muted-foreground", role === id && "bg-elevated text-foreground")}><Icon className="size-4" />{label}</button>)}</div>
    <nav className="mt-7 flex flex-col gap-1">{nav.map(([Icon,label],i)=><button key={label} className={cn("flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-elevated hover:text-foreground", i===0 && "bg-elevated text-foreground")}><Icon className="size-5" />{label}</button>)}</nav>
    <div className="mt-auto flex items-center gap-3 border-t border-border pt-5"><Avatar><AvatarFallback>FV</AvatarFallback></Avatar><div><p className="text-sm font-medium">Fabián Vega</p><p className="text-xs text-muted-foreground">RH Business School</p></div></div>
  </aside>
}

function MobileRoles({ role, setRole }: { role: Role; setRole: (role: Role) => void }) {
  return <div className="flex overflow-x-auto rounded-xl border border-border bg-card p-1 lg:hidden">{roles.map(({id,label,icon:Icon})=><button key={id} onClick={()=>setRole(id)} className={cn("flex min-w-fit flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs text-muted-foreground",role===id&&"bg-elevated text-foreground")}><Icon className="size-4"/>{label}</button>)}</div>
}

function AdminDashboard() {
 const stats = [
  [IconUsers,"Estudiantes activos","312","+18 este mes","good"],
  [IconSchool,"Matriculados hoy","6","+2 vs. ayer","good"],
  [IconCurrencyDollar,"Cartera pendiente","$4,180","14 estudiantes","warn"],
  [IconVideo,"Clases en vivo ahora","3","En curso","live"],
 ] as const
 return <div className="flex flex-col gap-5">
  <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">{stats.map(([Icon,label,value,note,tone])=><Card key={label}><CardHeader><div className="flex items-center justify-between"><div className="grid size-9 place-items-center rounded-lg bg-elevated text-accent"><Icon className="size-5"/></div><IconTrendingUp className={cn("size-4",tone==="warn"?"text-warning":"text-success")}/></div><CardDescription>{label}</CardDescription><CardTitle className="font-mono text-2xl">{value}</CardTitle></CardHeader><CardContent><p className={cn("text-xs",tone==="warn"?"text-warning":"text-success")}>{tone==="live"?<LiveBadge/>:note}</p></CardContent></Card>)}</div>
  <div className="grid gap-5 xl:grid-cols-[1.7fr_1fr]">
   <Card><CardHeader><CardTitle>Estudiantes por curso</CardTitle><CardAction><button className="text-xs font-medium text-accent">Ver reporte completo</button></CardAction></CardHeader><CardContent className="overflow-x-auto"><Table><TableHeader><TableRow><TableHead>Estudiante</TableHead><TableHead>Carrera</TableHead><TableHead>Curso</TableHead><TableHead>Estado</TableHead></TableRow></TableHeader><TableBody>{students.map(row=><TableRow key={row[0]}><TableCell className="font-medium text-foreground">{row[0]}</TableCell><TableCell>{row[1]}</TableCell><TableCell>{row[2]}</TableCell><TableCell><Badge variant="outline" className={row[3]==="Al día"?"border-success/20 bg-success/10 text-success":"border-danger/20 bg-danger/10 text-danger"}>{row[3]}</Badge></TableCell></TableRow>)}</TableBody></Table></CardContent></Card>
   <Card><CardHeader><CardTitle>Aulas activas</CardTitle><CardDescription>Monitorea las sesiones de hoy</CardDescription></CardHeader><CardContent className="flex flex-col gap-2">{[["Scrum Master","Fernanda Ruiz",true],["Black Belt — Módulo 4","Julián Soto",true],["OKR Certified","Laura Méndez",false]].map(([name,teacher,live])=><div key={String(name)} className="flex items-center justify-between rounded-xl border border-border bg-background p-3"><div><p className="text-sm font-medium">{name}</p><p className="text-xs text-muted-foreground">{teacher}</p></div>{live?<LiveBadge/>:<span className="text-xs text-muted-foreground">3:00pm</span>}</div>)}</CardContent></Card>
  </div>
 </div>
}

function ProfesorDashboard() {
 return <div className="flex flex-col gap-5">
  <div className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
   <Card className="border-accent/30 bg-elevated"><CardHeader><div className="flex items-center gap-2"><Badge variant="outline">CURSO ACTUAL</Badge><LiveBadge/></div><CardTitle className="mt-4 text-2xl">Black Belt — Módulo 4</CardTitle><CardDescription>28 estudiantes inscritos · Próxima sesión 10:30am</CardDescription></CardHeader><CardContent><Button className="brand-gradient h-11 border-0 font-bold text-background" onClick={()=>toast.success("Aula abierta",{description:"Black Belt — Módulo 4 está lista."})}><IconVideo data-icon="inline-start"/>Abrir clase</Button></CardContent></Card>
   <Card><CardHeader><CardTitle>Materiales</CardTitle><CardDescription>Recursos de este módulo</CardDescription></CardHeader><CardContent className="flex flex-col gap-2">{[["Guía DMAIC.pdf","46 descargas"],["Plantilla de proyecto.xlsx","31 descargas"]].map(([file,count])=><button key={file} onClick={()=>toast.success("Descarga iniciada",{description:file})} className="flex items-center justify-between rounded-xl border border-border p-3 text-left hover:bg-elevated"><span className="flex items-center gap-3"><IconFileText className="size-5 text-accent"/><span><span className="block text-sm font-medium">{file}</span><span className="text-xs text-muted-foreground">{count}</span></span></span><IconDownload className="size-4 text-muted-foreground"/></button>)}</CardContent></Card>
  </div>
  <Card><CardHeader><CardTitle>Notas y asistencia — Black Belt</CardTitle><CardDescription>Los promedios se calculan automáticamente</CardDescription></CardHeader><CardContent className="overflow-x-auto"><Table><TableHeader><TableRow><TableHead>Estudiante</TableHead><TableHead>Quiz 1</TableHead><TableHead>Quiz 2</TableHead><TableHead>Proyecto</TableHead><TableHead>Promedio</TableHead><TableHead>Asistencia</TableHead></TableRow></TableHeader><TableBody>{grades.map(({name,values,attendance})=>{const avg=Math.round(values.reduce((a,b)=>a+b,0)/values.length);return <TableRow key={name}><TableCell className="font-medium text-foreground">{name}</TableCell>{values.map((v,i)=><TableCell className="font-mono" key={i}>{v}</TableCell>)}<TableCell className={cn("font-mono font-semibold",avg>=85?"text-success":"text-warning")}>{avg}</TableCell><TableCell className="font-mono">{attendance}</TableCell></TableRow>})}</TableBody></Table></CardContent></Card>
 </div>
}

function EstudianteDashboard() {
 const [activeChapter,setActiveChapter]=useState(0); const [enrolled,setEnrolled]=useState<string[]>([])
 const courses=[["Product Owner","Nuevo","18 ago · 24 horas"],["Agile Coach","Recomendado","2 sep · 32 horas"],["OKR Certified","Popular","15 sep · 20 horas"]]
 const enroll=(name:string)=>{setEnrolled(v=>[...v,name]);toast.success("Matrícula confirmada",{description:`Ya estás inscrito en ${name}.`})}
 return <div className="flex flex-col gap-5">
  <section className="brand-gradient rounded-2xl p-6 text-background sm:p-8"><div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"><div><div className="mb-4"><LiveBadge dark/></div><h2 className="font-heading text-3xl font-bold text-balance">Scrum Master — en vivo ahora</h2><p className="mt-2 text-sm font-medium text-background/75">Prof. Fernanda Ruiz · llevas 12 min de retraso</p></div><Button className="h-12 bg-background px-6 font-bold text-foreground hover:bg-background/90" onClick={()=>toast.success("Entrando al aula en vivo")}><IconVideo data-icon="inline-start"/>Unirse a la clase</Button></div></section>
  <Card><CardHeader><CardTitle>Próximos cursos para ti</CardTitle><CardDescription>Continúa impulsando tu perfil profesional</CardDescription></CardHeader><CardContent><div className="flex gap-3 overflow-x-auto pb-2">{courses.map(([name,tag,date])=><div key={name} className="flex min-w-64 flex-col rounded-xl border border-border bg-background p-4"><Badge variant="outline" className="w-fit text-accent">{tag}</Badge><h3 className="mt-5 font-heading text-lg font-semibold">{name}</h3><p className="mt-1 text-xs text-muted-foreground">{date}</p><Button variant="outline" className="mt-5 w-full" disabled={enrolled.includes(name)} onClick={()=>enroll(name)}>{enrolled.includes(name)?<><IconCheck data-icon="inline-start"/>Matriculado</>:"Matricularme"}</Button></div>)}</div></CardContent></Card>
  <div className="grid gap-5 xl:grid-cols-[1.7fr_1fr]">
   <Card><CardHeader><CardTitle>Clases grabadas</CardTitle><CardDescription>Retoma la última sesión donde prefieras</CardDescription></CardHeader><CardContent><div className="grid gap-4 lg:grid-cols-[1.45fr_1fr]"><div><button aria-label="Reproducir clase grabada" onClick={()=>toast("Reproduciendo clase",{description:chapters[activeChapter][1]})} className="group relative aspect-video w-full overflow-hidden rounded-xl bg-elevated"><Image src="/images/scrum-class.png" alt="Profesora impartiendo una clase virtual de Scrum" fill className="object-cover opacity-45"/><Badge className="absolute left-3 top-3 bg-background/90 text-foreground">Grabada</Badge><span className="absolute inset-0 grid place-items-center"><span className="grid size-14 place-items-center rounded-full bg-foreground text-background"><IconPlayerPlay className="size-6 fill-current"/></span></span></button><h3 className="mt-3 font-heading font-semibold">Sprint planning: de la teoría a la práctica</h3><p className="mt-1 text-xs text-muted-foreground">Prof. Fernanda Ruiz · 8 ago 2026 · 58 min</p></div><div className="flex flex-col gap-1">{chapters.map(([time,name],i)=><button key={time} onClick={()=>setActiveChapter(i)} className={cn("flex items-center gap-3 rounded-lg px-3 py-3 text-left hover:bg-elevated",activeChapter===i&&"bg-elevated text-accent")}><span className="font-mono text-xs text-muted-foreground">{time}</span><span className="text-sm font-medium">{name}</span></button>)}</div></div></CardContent></Card>
   <Card><CardHeader><CardTitle>Estado de cuenta</CardTitle></CardHeader><CardContent className="flex flex-col gap-6"><div className="flex flex-col items-center rounded-xl border border-success/20 bg-success/5 px-4 py-7 text-center"><div className="grid size-11 place-items-center rounded-full bg-success/15 text-success"><IconCheck className="size-6"/></div><p className="mt-3 text-sm font-semibold">No tienes pagos pendientes</p><p className="mt-1 text-xs text-muted-foreground">Tu cuenta está al día</p></div><div className="rounded-xl bg-background p-4"><p className="text-xs text-muted-foreground">Mi promedio</p><div className="mt-2 flex items-end justify-between"><span className="font-mono text-3xl font-semibold">91.4</span><span className="flex items-center gap-1 text-xs text-success"><IconTrendingUp className="size-4"/>+2.3</span></div><div className="mt-4 flex items-center justify-between text-xs text-muted-foreground"><span>Asistencia</span><span className="font-mono text-foreground">18/20</span></div></div></CardContent></Card>
  </div>
 </div>
}

const titles: Record<Role,[string,string]>={admin:["Panel administrativo","Vista general de la operación académica"],profesor:["Buenos días, Fabián","Tus clases, materiales y resultados"],estudiante:["Hola, Fabián","Todo lo que necesitas para avanzar hoy"]}
export function CampusApp(){const[role,setRole]=useState<Role>("estudiante");return <main className="min-h-screen bg-background text-foreground"><div className="mx-auto flex min-h-screen max-w-[1800px]"><Sidebar role={role} setRole={setRole}/><div className="min-w-0 flex-1 p-4 sm:p-6 lg:p-7"><MobileRoles role={role} setRole={setRole}/><header className="mb-6 mt-5 flex items-center justify-between lg:mt-0"><div><h1 className="font-heading text-xl font-semibold">{titles[role][0]}</h1><p className="mt-1 text-sm text-muted-foreground">{titles[role][1]}</p></div><div className="flex gap-2"><Button variant="outline" size="icon" aria-label="Notificaciones"><IconBell/></Button><Button variant="outline" size="icon" aria-label="Configuración"><IconSettings/></Button></div></header>{role==="admin"?<AdminDashboard/>:role==="profesor"?<ProfesorDashboard/>:<EstudianteDashboard/>}</div></div></main>}
