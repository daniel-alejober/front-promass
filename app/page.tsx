"use client";
import Wrapper from "@/components/containers/Wrapper";
import AuthForm from "@/features/auth/components/AuthForm";

export default function Home() {
  return (
    <Wrapper>
      <div className="hidden lg:block lg:w-1/2">
        <img
          src="https://images.pexels.com/photos/9283595/pexels-photo-9283595.jpeg?_gl=1*1kc15xk*_ga*MTM3MjgyMzA3MS4xNzgyNjE1ODA2*_ga_8JE65Q40S6*czE3ODI2MTU4MDYkbzEkZzEkdDE3ODI2MTY1OTAkajMwJGwwJGgw"
          alt="login"
          className="h-screen w-full object-cover"
        />
        <div className="absolute top-16 left-16 max-w-md text-white">
          <h1 className="text-5xl font-bold leading-tight">
            Bienvenido a<span className="block text-cyan-300">Promass</span>
          </h1>

          <p className="mt-6 text-lg text-gray-200">
            Plataforma para la administración de proveedores, autenticación
            segura y gestión empresarial.
          </p>
        </div>
      </div>
      <AuthForm />
    </Wrapper>
  );
}
