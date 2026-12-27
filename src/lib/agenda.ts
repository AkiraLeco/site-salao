// Contas do atendimento: tempo e preço dos serviços escolhidos.

import type { Servico } from "../dados/salao.ts";

export function resumir(escolhidos: Servico[]) {
  return {
    minutos: escolhidos.reduce((soma, s) => soma + s.minutos, 0),
    preco: escolhidos.reduce((soma, s) => soma + s.preco, 0),
    aPartirDe: escolhidos.some((s) => s.aPartirDe),
  };
}

// 135 vira "2 h 15"; 45 vira "45 min"
export function emHoras(minutos: number) {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h} h` : `${h} h ${String(m).padStart(2, "0")}`;
}

export function emReais(valor: number) {
  return `R$ ${valor.toLocaleString("pt-BR")}`;
}
