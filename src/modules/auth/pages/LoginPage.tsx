import { Link, Navigate, useSearchParams } from "react-router";
import { Eye, EyeOff, Recycle } from "lucide-react";

import { Button } from "@shadcn/components/ui/button";
import { Input } from "@shadcn/components/ui/input";
import { Label } from "@shadcn/components/ui/label";

import { safeRedirect } from "../helpers/redirect";
import { useLogin } from "../hooks/use-login";
import { isSessionActive, useAuthStore } from "../stores/useAuthStore";

export const LoginPage = () => {
  const [searchParams] = useSearchParams();
  const token = useAuthStore((s) => s.token);
  const expiration = useAuthStore((s) => s.expiration);

  const {
    email,
    password,
    showPassword,
    setEmail,
    setPassword,
    toggleShowPassword,
    canSubmit,
    onSubmit,
    loginMutation,
  } = useLogin();

  const redirect = safeRedirect(searchParams.get("redirect"));

  if (isSessionActive({ token, expiration })) {
    return <Navigate to={redirect} replace />;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm rounded-base border-2 border-border bg-secondary-background p-6 shadow-shadow">
        <div className="mb-6 flex flex-col items-center gap-2 text-center">
          <div className="flex size-12 items-center justify-center rounded-base border-2 border-border bg-main">
            <Recycle className="size-6" />
          </div>
          <h1 className="text-2xl font-heading font-bold">Recifuturo</h1>
          <p className="text-sm text-foreground/70">
            Panel de administración
          </p>
        </div>

        <form onSubmit={onSubmit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="login-email">Correo electrónico</Label>
            <Input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="correo@ejemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="login-password">Contraseña</Label>
            <div className="relative">
              <Input
                id="login-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pr-10"
                required
              />
              <button
                type="button"
                onClick={toggleShowPassword}
                className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-foreground/60 transition-colors hover:text-foreground"
                aria-label={
                  showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                }
              >
                {showPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={!canSubmit}>
            {loginMutation.isPending ? "Ingresando..." : "Ingresar"}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Link
            to="/products"
            className="text-sm font-heading underline underline-offset-4"
          >
            Volver al catálogo
          </Link>
        </div>
      </div>
    </div>
  );
};
