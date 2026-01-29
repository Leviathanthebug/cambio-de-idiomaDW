"use client";

import { useState, useEffect } from "react";
import wordsData from "@/data/words.json";
import LanguageButton from "@/components/LanguageButton";

export default function Home() {
  const [idioma, setIdioma] = useState<"es" | "en">("es");
  const [lista, setLista] = useState<string[]>([]);

  useEffect(() => {
    const nuevasPalabras = wordsData.map((item) => item[idioma]);
    setLista(nuevasPalabras);
  }, [idioma]);

  return (
    <div className="container mt-5 text-center">
     
      <div className="d-flex justify-content-center gap-3 mb-4">
        <LanguageButton
          language="Español"
          onClick={() => setIdioma("es")}
          className="btn btn-primary"
        />
        <LanguageButton
          language="Inglés"
          onClick={() => setIdioma("en")}
          className="btn btn-success"
        />
      </div>

      <ul className="list-group mx-auto" style={{ maxWidth: "400px" }}>
        {lista.map((palabra, index) => (
          <li
            key={index}
            className="list-group-item d-flex justify-content-center align-items-center py-3"
          >
            <span className="fs-5">{palabra}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}