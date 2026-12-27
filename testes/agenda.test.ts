import test from "node:test";
import assert from "node:assert/strict";
import { servicos } from "../src/dados/salao.ts";
import { cabe, emHoras, emReais, hojeAqui, montarMensagem, proximosDias, resumir } from "../src/lib/agenda.ts";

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

test("mostra de terça a sábado, a partir da semana de amanhã", () => {
  assert.deepEqual(proximosDias("2026-12-27", 1), ["2026-12-29", "2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02"]);
  assert.equal(proximosDias("2027-01-02", 1)[0], "2027-01-05"); // sábado: já passa para a outra semana
  assert.equal(proximosDias("2027-01-06", 1)[0], "2027-01-05"); // quarta: mesma semana
  assert.equal(proximosDias("2027-01-06").length, 15);
});

test("só libera o horário em que o serviço cabe", () => {
  const hoje = "2026-12-27";
  assert.equal(cabe("2026-12-29", 13, 300, hoje), true); // terça, termina às 18 h
  assert.equal(cabe("2026-12-29", 13, 315, hoje), false);
  assert.equal(cabe("2027-01-02", 13, 210, hoje), false); // sábado fecha às 16 h
  assert.equal(cabe("2027-01-01", 9, 60, hoje), false); // feriado
  assert.equal(cabe("2026-12-28", 9, 60, hoje), false); // segunda
  assert.equal(cabe("2026-12-29", 9, 60, "2026-12-29"), false); // hoje não
});

test("usa a data de Santo André, não a do servidor", () => {
  assert.equal(hojeAqui(new Date("2026-12-28T01:30:00Z")), "2026-12-27");
});

test("monta a mensagem do WhatsApp", () => {
  const dois = servicos.filter((s) => ["corte", "mechas"].includes(s.id));
  assert.equal(
    montarMensagem(dois, "2027-01-07", "de manhã", "Dora"),
    "Oi, Dora! Quero marcar corte e mechas para quinta-feira, 7 de janeiro, de manhã. No site deu 4 h 30 e a partir de R$ 510. Tem horário?",
  );
});
