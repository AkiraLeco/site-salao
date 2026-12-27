"use client";

// Serviços escolhidos. O espelho e o catálogo usam a mesma lista.

import { useSyncExternalStore } from "react";

const NENHUM: string[] = [];
let ids = NENHUM;
const ouvintes = new Set<() => void>();

function gravar(novos: string[]) {
  ids = novos;
  ouvintes.forEach((avisar) => avisar());
}

function ouvir(avisar: () => void) {
  ouvintes.add(avisar);
  return () => {
    ouvintes.delete(avisar);
  };
}

export function useEscolha() {
  return {
    ids: useSyncExternalStore(ouvir, () => ids, () => NENHUM),
    trocar: (id: string) => gravar(ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]),
    escolher: (novos: string[]) => gravar(novos),
  };
}
