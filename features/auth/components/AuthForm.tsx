"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { FaEnvelope } from "react-icons/fa";
import useGlobal from "@/hooks/useGlobal";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignInFormDataType, SignInSchema } from "../schema/authSchema";
import { showAlert } from "@/utils/showAlert";
import { signInAction } from "../actions/signInAction";
import CustomInput from "@/components/CustomInput";
import ButtonPassword from "./ButtonPassword";
import ThemeSwitcher from "@/components/ThemeSwitcher";

const AuthForm = () => {
  const { toast } = useGlobal();
  const [showPassword, setShowPassword] = useState(false);
  const date = new Date();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(SignInSchema),
    mode: "all",
  });

  const onSubmit = async (data: SignInFormDataType) => {
    const response = await signInAction(data);
    if (response && response.data)
      localStorage.setItem("user", JSON.stringify(response.data.user));

    const tipo = response.data ? "success" : "error";
    showAlert({
      toast,
      tipo,
      message: response.message,
      status: response.status,
    });

    router.replace("/dashboard");
    return;
  };

  return (
    <div className="flex w-full items-center justify-center px-6 lg:w-1/2">
      <ThemeSwitcher className="absolute right-6 top-6 z-50" />
      <div className="w-full max-w-md rounded-3xl border border-white/20 bg-white/70 p-10 shadow-2xl backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-900/80">
        <div className="text-center">
          <h2 className="text-4xl font-bold">Bienvenido</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-zinc-400">
            Inicia sesión para continuar
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <CustomInput
            label="Correo electrónico"
            id="email"
            type="email"
            placeholder="correo@empresa.com"
            Icon={FaEnvelope}
            {...register("email")}
            error={errors.email?.message}
          />

          <CustomInput
            label="Contraseña"
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            Icon={FaEnvelope}
            Component={() => (
              <ButtonPassword
                setShowPassword={setShowPassword}
                showPassword={showPassword}
              />
            )}
            {...register("password")}
            error={errors.password?.message}
          />

          <button
            type="submit"
            className="w-full rounded-xl bg-cyan-500 py-3 font-semibold text-white transition hover:bg-cyan-600 active:scale-95"
          >
            Iniciar sesión
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-slate-400">
          © {date.getFullYear()} Promass - Todos los derechos reservados
        </p>
      </div>
    </div>
  );
};

export default AuthForm;
