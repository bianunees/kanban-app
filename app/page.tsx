"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { Home, PlusCircle, LogOut } from "lucide-react";

export default function HomePage() {
  const router = useRouter();

  return (
    <main className="flex min-h-screen bg-white text-gray-900">
      <aside className="w-64 h-screen bg-purple-100 border-r border-purple-200 flex flex-col items-center py-8">
        <Image
          src="/Logo1.png"
          alt="Logo"
          width={80}
          height={80}
          className="mb-10"
        />

        <nav className="flex flex-col gap-4 w-full px-6">
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-3 px-4 py-2 font-semibold rounded-lg bg-purple-300 text-purple-900 shadow-sm"
          >
            <Home size={20} />
            Home
          </button>

          <button
            onClick={() => alert("Abrir modal para criar projeto")}
            className="flex items-center gap-3 px-4 py-2 font-semibold rounded-lg bg-purple-200 text-purple-800 hover:bg-purple-300 transition-all"
          >
            <PlusCircle size={20} />
            Criar Projeto
          </button>
        </nav>

        <div className="mt-auto px-6 w-full">
          <button
            onClick={() => router.push("/login")}
            className="flex items-center gap-3 px-4 py-2 w-full font-semibold rounded-lg bg-purple-200 text-purple-800 hover:bg-purple-300 transition-all"
          >
            <LogOut size={20} />
            Sair
          </button>
        </div>
      </aside>

      <section className="flex-1 flex flex-col items-center justify-center p-10">
        <Image
          src="/Logo1.png"
          alt="Logo Kanban"
          width={120}
          height={120}
          className="mb-6 opacity-90"
        />

        <h1 className="text-4xl font-bold text-purple-700 mb-3">
          Bem-vinda ao Kanban
        </h1>

        <p className="text-gray-600 text-lg mb-10 text-center max-w-xl">
          Organize suas tarefas, acompanhe seu progresso e gerencie seus projetos com facilidade.
        </p>

        <button
          onClick={() => router.push("/kanban")}
          className="px-8 py-3 bg-purple-600 text-white rounded-xl font-semibold shadow-md hover:bg-purple-700 transition-all"
        >
          Acessar o Kanban
        </button>

        <p className="text-gray-400 text-sm mt-12">
          © 2025 Kanban. Todos os direitos reservados.
        </p>
      </section>
    </main>
  );
}
