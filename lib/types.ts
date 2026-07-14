export type AppRole = "admin" | "profesor" | "estudiante"
export type Profile = { id: string; nombre_completo: string; role: AppRole; telefono: string | null }
export type Programa = { id: string; nombre: string; descripcion: string | null }
export type Periodo = { id: string; nombre: string; fecha_inicio: string; fecha_fin: string }
export type Matricula = {
  id: string
  estado: "activa" | "pendiente" | "completada" | "cancelada"
  fecha_matricula: string
  notas: string | null
  profiles: { nombre_completo: string } | null
  programas: { nombre: string } | null
  periodos: { nombre: string } | null
}
