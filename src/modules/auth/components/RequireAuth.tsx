import { Link, Navigate, Outlet, useLocation } from "react-router";

import {
  hasAnyRole,
  isSessionActive,
  useAuthStore,
} from "../stores/useAuthStore";

interface RequireAuthProps {
  allowedRoles?: string[];
}

export const RequireAuth = ({ allowedRoles }: RequireAuthProps) => {
  const location = useLocation();
  const token = useAuthStore((s) => s.token);
  const expiration = useAuthStore((s) => s.expiration);
  const user = useAuthStore((s) => s.user);

  if (!isSessionActive({ token, expiration })) {
    const redirect = encodeURIComponent(
      location.pathname + location.search,
    );

    return <Navigate to={`/login?redirect=${redirect}`} replace />;
  }

  if (allowedRoles && !hasAnyRole(user, allowedRoles)) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
        <h1 className="text-2xl font-bold">No autorizado</h1>
        <p className="text-sm text-foreground/70">
          No tienes permisos para acceder al panel de administración.
        </p>
        <Link to="/products" className="text-sm font-heading underline">
          Volver al catálogo
        </Link>
      </div>
    );
  }

  return <Outlet />;
};
