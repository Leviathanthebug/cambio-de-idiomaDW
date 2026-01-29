"use client";

import {useState, useEffect} from "react";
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
      <div style={{padding: "20px", textAlign: "center"}}>
        <div>
          <LanguageButton language="Español" onClick={() => setIdioma("es")}/>
          <LanguageButton language="Ingles" onClick={() => setIdioma("en")}/>
        </div>
        <ul style={{listStyle: "none", padding: 0}}>
          {lista.map((palabra, index) => (
              <li key={index} style={{fontSize: "1.2rem", margin: "5px 0"}}>
                {palabra}
              </li>
          ))}
        </ul>
      </div>
  );
}
