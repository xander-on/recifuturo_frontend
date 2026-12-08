import { useState, type FormEvent } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { isAxiosError } from "axios";

import { toast } from "@/libraries/shadcn/components/ui";
import { loginAction } from "../actions/login.action";
import { safeRedirect } from "../helpers/redirect";
import { useAuthStore } from "../stores/useAuthStore";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const useLogin = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const setSession = useAuthStore((s) => s.setSession);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const loginMutation = useMutation({
    mutationFn: loginAction,
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();

    loginMutation.mutate(
      { email: email.trim(), password },
      {
        onSuccess: (data) => {
          setSession(data.token, data.expiration);

          toast.add({ title: "Bienvenido", type: "success" });

          navigate(safeRedirect(searchParams.get("redirect")), {
            replace: true,
          });
        },
        onError: (error) => {
          const isUnauthorized =
            isAxiosError(error) && error.response?.status === 401;

          const details =
            isAxiosError<{ details?: string[] }>(error) &&
            Array.isArray(error.response?.data?.details)
              ? error.response.data.details.join(", ")
              : undefined;

          toast.add({
            title: "Error al iniciar sesión",
            description: isUnauthorized
              ? "Credenciales inválidas."
              : details ?? "Ocurrió un error inesperado.",
            type: "error",
          });
        },
      },
    );
  };

  const canSubmit =
    EMAIL_REGEX.test(email.trim()) &&
    password.length > 0 &&
    !loginMutation.isPending;

  return {
    email,
    password,
    showPassword,
    setEmail,
    setPassword,
    toggleShowPassword: () => setShowPassword((value) => !value),
    canSubmit,
    onSubmit,
    loginMutation,
  };
};
