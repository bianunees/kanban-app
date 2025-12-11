"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();

  const [cpf, setCpf] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  function handleLogin() {
    // usuário fake para validação
    const CPF_CORRETO = "12345678900";
    const SENHA_CORRETA = "123";

    if (cpf === CPF_CORRETO && senha === SENHA_CORRETA) {
      setErro("");
      router.push("/"); // vai para a HOME
    } else {
      setErro("CPF ou senha incorretos."); // mostra erro
    }
  }

  return (
    <main className="relative flex items-center justify-center min-h-screen bg-purple-700">
      <div className="relative z-10 bg-black/70 p-8 rounded-2xl shadow-xl w-96 flex flex-col items-center text-white">
        
        <Image
          src="/Logo1.png"
          alt="Logo Kanban"
          width={90}
          height={90}
          className="mb-6"
        />

        <div className="w-full mb-4">
          <label className="block text-sm mb-1">Login (CPF)</label>
          <input
            type="text"
            value={cpf}
            onChange={(e) => setCpf(e.target.value)}
            placeholder="Digite seu CPF"
            className="w-full px-4 py-2 rounded-md bg-gray-300 text-black focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div className="w-full mb-6">
          <label className="block text-sm mb-1">Senha</label>
          <input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            placeholder="Digite sua senha"
            className="w-full px-4 py-2 rounded-md bg-gray-300 text-black focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {erro && (
          <p className="text-red-400 text-sm mb-4">
            {erro}
          </p>
        )}

        <button
          onClick={handleLogin}
          className="w-full bg-gray-400 text-black py-2 rounded-md font-semibold hover:bg-purple-600 hover:text-white transition-all"
        >
          ENTRAR
        </button>

        <p className="text-xs text-gray-400 mt-8">
          © 2025 Kanban. Todos os direitos reservados.
        </p>
      </div>
    </main>
  );
}
