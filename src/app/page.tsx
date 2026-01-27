"use client";

import {useEffect, useState} from "react";
import Tarjeta from "@/app/components/Tarjeta";
import Persona from "@/app/models/Persona";

export default function Home() {
  const [personas, setPersonas] = useState<Persona[]>([]);

  useEffect(() => {
    const datosIniciales: Persona[] = [
      {id: 1, nombre: "Edwin", ocupacion: "Desarrollador", pais: "España"},
      {id: 2, nombre: "Kevin", ocupacion: "Diseñador", pais: "México"},
      {id: 3, nombre: "Carlos", ocupacion: "Administrador", pais: "Argentina"}
    ];
    setPersonas(datosIniciales);
  }, []);

  return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <main className="flex min-h-screen w-full max-w-3xl flex-col items-center py-32 px-16 bg-white dark:bg-black">
          {personas.map((persona) => (
              <Tarjeta
                  key={persona.id}
                  nombre={persona.nombre}
                  ocupacion={persona.ocupacion}
                  pais={persona.pais}
              />
          ))}
        </main>
      </div>
  );
}
