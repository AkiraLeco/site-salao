"use client";

// O espelho da abertura mostra os trabalhos. "Quero parecido" marca os serviços e leva ao catálogo.

import Image from "next/image";
import { useState } from "react";
import { servicos, trabalhos, type Trabalho } from "@/dados/salao";
import { emHoras, resumir } from "@/lib/agenda";
import { useEscolha } from "@/lib/useEscolha";
import { Cabelo } from "./Cabelo";

function Figura({ trabalho, tamanho }: { trabalho: Trabalho; tamanho: string }) {
  if (!trabalho.foto) return <Cabelo desenho={trabalho.desenho} />;
  return <Image src={trabalho.foto} alt="" width={640} height={640} sizes={tamanho} />;
}

export function Espelho() {
  const [atual, setAtual] = useState(0);
  const { escolher } = useEscolha();
  const trabalho = trabalhos[atual];
  const feitos = servicos.filter((s) => trabalho.servicos.includes(s.id));

  function querer() {
    escolher(trabalho.servicos);
    const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("catalogo")?.scrollIntoView({ behavior: calmo ? "auto" : "smooth" });
  }

  return (
    <section className="espelho" aria-label="Trabalhos">
      <div className="moldura">
        {trabalhos.map((t, i) => (
          <div key={t.id} className="reflexo" data-visivel={i === atual}>
            <Figura trabalho={t} tamanho="(max-width: 860px) 80vw, 420px" />
          </div>
        ))}
      </div>

      <ul className="amostras" aria-label="Escolher trabalho">
        {trabalhos.map((t, i) => (
          <li key={t.id}>
            <button type="button" aria-label={t.nome} aria-pressed={i === atual} onClick={() => setAtual(i)}>
              <Figura trabalho={t} tamanho="56px" />
            </button>
          </li>
        ))}
      </ul>

      <div className="legenda" aria-live="polite">
        <div key={trabalho.id}>
          <h2>{trabalho.nome}</h2>
          <p>{trabalho.conta}</p>
          <p className="feitos">
            {feitos.map((s) => s.nome).join(" e ")}, {emHoras(resumir(feitos).minutos)}
          </p>
        </div>
        <button type="button" className="botao" onClick={querer}>
          Quero parecido
        </button>
      </div>
    </section>
  );
}
