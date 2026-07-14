import { AuthForm } from "@/components/auth-form"

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string; confirmed?: string }> }) {
  const { error, confirmed } = await searchParams
  return <AuthForm mode="login" error={error} confirmed={confirmed === "true"} />
}
