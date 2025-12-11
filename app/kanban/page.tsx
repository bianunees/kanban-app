"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Home, PlusCircle, LogOut } from "lucide-react";

export default function HomeKanban() {
  const router = useRouter();

  const [tasks, setTasks] = useState({
    todo: ["Criar layout do projeto", "Ajustar login", "Revisar design"],
    doing: ["Criando sidebar", "Ajustando modais"],
    done: ["Criado repositório", "Configurado ambiente"],
  });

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
            className="flex items-center gap-3 px-4 py-2 font-semibold rounded-lg bg-purple-200 text-purple-800 hover:bg-purple-300 transition-all"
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

      <section className="flex-1 p-10">

  
        <header className="flex justify-between items-center mb-10">
          <h1 className="text-3xl font-bold tracking-wide text-purple-700">
            Kanban Dashboard
          </h1>
        </header>

 
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">

          <div className="p-5 rounded-2xl shadow-md border border-purple-200">
            <h2 className="text-xl font-semibold mb-4 text-purple-700">
              A Fazer
            </h2>

            <div className="space-y-4">
              {tasks.todo.map((item, index) => (
                <div
                  key={index}
                  className="bg-purple-100 p-4 rounded-xl border border-purple-300/40 shadow-sm hover:scale-[1.02] transition-all"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

        
          <div className="p-5 rounded-2xl shadow-md border border-purple-200">
            <h2 className="text-xl font-semibold mb-4 text-purple-700">
              Em Progresso
            </h2>

            <div className="space-y-4">
              {tasks.doing.map((item, index) => (
                <div
                  key={index}
                  className="bg-purple-100 p-4 rounded-xl border border-purple-300/40 shadow-sm hover:scale-[1.02] transition-all"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

         
          <div className="p-5 rounded-2xl shadow-md border border-purple-200">
            <h2 className="text-xl font-semibold mb-4 text-purple-700">
              Concluído
            </h2>

            <div className="space-y-4">
              {tasks.done.map((item, index) => (
                <div
                  key={index}
                  className="bg-purple-100 p-4 rounded-xl border border-purple-300/40 shadow-sm hover:scale-[1.02] transition-all"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
