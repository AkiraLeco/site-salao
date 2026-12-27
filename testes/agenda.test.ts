import test from "node:test";
import assert from "node:assert/strict";
import { servicos } from "../src/dados/salao.ts";
import { emHoras, emReais, resumir } from "../src/lib/agenda.ts";

test("soma tempo e preço", () => {
  const dois = servicos.filter((s) => ["corte", "mechas"].includes(s.id));
  assert.deepEqual(resumir(dois), { minutos: 270, preco: 510, aPartirDe: true });
  assert.deepEqual(resumir([]), { minutos: 0, preco: 0, aPartirDe: false });
});

test("escreve o tempo e o preço do jeito que se fala", () => {
  assert.equal(emHoras(45), "45 min");
  assert.equal(emHoras(60), "1 h");
  assert.equal(emHoras(65), "1 h 05");
  assert.equal(emReais(1420), "R$ 1.420");
});

test("serviços têm id único, tempo e preço válidos", () => {
  assert.equal(new Set(servicos.map((s) => s.id)).size, servicos.length);
  for (const s of servicos) assert.ok(s.minutos > 0 && s.minutos % 15 === 0 && s.preco > 0);
});

test("trabalhos do espelho usam serviços que existem", async () => {
  const { trabalhos } = await import("../src/dados/salao.ts");
  const ids = new Set(servicos.map((s) => s.id));
  for (const t of trabalhos) assert.ok(t.servicos.length > 0 && t.servicos.every((id) => ids.has(id)));
});
