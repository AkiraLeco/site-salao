"use client";

// Primeira tela: escolher os serviços. A mecha cresce com o tempo somado.

import { useState } from "react";
import { servicos } from "@/dados/salao";
import { emHoras, emReais, resumir } from "@/lib/agenda";
import { Mecha } from "./Mecha";

const HORAS = 6; // tamanho da régua

export function Escolha() {
  const [ids, setIds] = useState<string[]>([]);
  const escolhidos = servicos.filter((s) => ids.includes(s.id));
  const { minutos, preco, aPartirDe } = resumir(escolhidos);
  const parte = Math.min(minutos / 60 / HORAS, 1);
  const tem = (efeito: string) => escolhidos.some((s) => s.efeito === efeito);

  const trocar = (id: string) =>
    setIds((atual) => (atual.includes(id) ? atual.filter((x) => x !== id) : [...atual, id]));

  return (
    <div className="escolha">
      <ul className="servicos" aria-label="Serviços">
        {servicos.map((s) => (
          <li key={s.id}>
            <button type="button" aria-pressed={ids.includes(s.id)} onClick={() => trocar(s.id)}>
              <span className="marca-servico" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12.500l4.500 4.500L19 7.500" />
                </svg>
              </span>
              <span className="nome">
                {s.nome}
                <small>{s.detalhe}</small>
              </span>
              <span className="valor">
                {s.aPartirDe && <small>a partir de</small>}
                {emReais(s.preco)}
                <small>{emHoras(s.minutos)}</small>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="regua" aria-hidden="true">
        <ol>
          {Array.from({ length: HORAS }, (_, i) => (
            <li key={i} data-passou={parte >= (i + 1) / HORAS}>
              {i + 1} h
            </li>
          ))}
        </ol>
        <div className="janela">
          <div className="mecha" style={{ transform: `translateY(calc(var(--regua) * ${parte - 1}))` }}>
            <Mecha mechas={tem("mechas")} cor={tem("cor")} />
          </div>
        </div>
      </div>

      <div className="resumo">
        <p role="status">
          {minutos === 0 ? (
            "Toque em um serviço para começar"
          ) : (
            <>
              <strong>{emHoras(minutos)}</strong>
              <span>
                {aPartirDe ? "a partir de " : ""}
                {emReais(preco)}
              </span>
            </>
          )}
        </p>
        <button type="button" disabled={minutos === 0}>
          Escolher o dia
        </button>
      </div>
    </div>
  );
}
