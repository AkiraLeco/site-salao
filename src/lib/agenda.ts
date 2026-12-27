// Contas do atendimento: tempo e preço dos serviços escolhidos.

import { feriados, horario, type Servico } from "../dados/salao.ts";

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

// Datas ficam no formato "2027-01-07" e são contadas em UTC, para o fuso do celular não mudar o dia.
const data = (dia: string) => new Date(`${dia}T00:00:00Z`);
const escrever = (dia: string, opcoes: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("pt-BR", { ...opcoes, timeZone: "UTC" }).format(data(dia));

export const diaPorExtenso = (dia: string) => escrever(dia, { weekday: "long", day: "numeric", month: "long" });
export const mesCurto = (dia: string) => escrever(dia, { month: "short" }).replace(".", "");

// A data de hoje em Santo André.
export function hojeAqui(agora = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(agora);
}

export function somarDias(dia: string, quantos: number) {
  const d = data(dia);
  d.setUTCDate(d.getUTCDate() + quantos);
  return d.toISOString().slice(0, 10);
}

// Dias de terça a sábado, em semanas inteiras, começando na semana de amanhã.
export function proximosDias(hoje: string, semanas = 3) {
  const amanha = somarDias(hoje, 1);
  const diaDaSemana = data(amanha).getUTCDay();
  const terca = somarDias(amanha, diaDaSemana === 0 ? 2 : 2 - diaDaSemana);
  return Array.from({ length: semanas * 5 }, (_, i) => somarDias(terca, Math.floor(i / 5) * 7 + (i % 5)));
}

// O atendimento cabe nesse dia, começando nessa hora?
export function cabe(dia: string, comeca: number, minutos: number, hoje: string) {
  const aberto = horario[data(dia).getUTCDay()];
  if (!aberto || dia <= hoje || feriados.includes(dia.slice(5))) return false;
  return comeca >= aberto.abre && comeca * 60 + minutos <= aberto.fecha * 60;
}

// "corte, escova e manicure"
export const juntar = (nomes: string[]) =>
  nomes.length < 2 ? (nomes[0] ?? "") : `${nomes.slice(0, -1).join(", ")} e ${nomes[nomes.length - 1]}`;

export function montarMensagem(escolhidos: Servico[], dia: string, frase: string, quem: string) {
  const { minutos, preco, aPartirDe } = resumir(escolhidos);
  const nomes = juntar(escolhidos.map((s) => s.nome.toLowerCase()));
  return `Oi, ${quem}! Quero marcar ${nomes} para ${diaPorExtenso(dia)}, ${frase}. No site deu ${emHoras(minutos)} e ${aPartirDe ? "a partir de " : ""}${emReais(preco)}. Tem horário?`;
}
