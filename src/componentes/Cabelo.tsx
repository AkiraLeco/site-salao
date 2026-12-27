// Desenho de cabelo visto de costas. Fica no lugar da foto enquanto ela não existe.

import type { Desenho } from "@/dados/salao";

const n = (v: number) => Number(v.toFixed(1));

function fio(i: number, total: number, { tipo, ate }: Desenho) {
  const lado = (i / (total - 1)) * 2 - 1;
  const acaso = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
  const fim = ate - acaso * (tipo === "cachos" ? 26 : 9) - (tipo === "liso" ? 0 : Math.abs(lado) * 14);
  const [altura, volta, raio] = { liso: [1.2, 0.02, 62], ondas: [8, 0.062, 72], cachos: [9, 0.2, 84], crespo: [0, 0, 0] }[tipo];
  const pontos: string[] = [];
  for (let y = 52; y <= fim; y += tipo === "cachos" ? 4 : 7) {
    const t = (y - 52) / (ate - 52);
    const topo = Math.sqrt(Math.min(1, (y - 50) / 62));
    const x = 150 + lado * raio * topo * (1 + (tipo === "liso" ? 0.03 : 0.16) * t);
    const mexe = altura * Math.min(1, t * 2.4) * Math.sin(y * volta + (tipo === "ondas" ? lado * 1.1 : i * 1.7));
    pontos.push(`${n(x + mexe)} ${y}`);
  }
  return `M150 50L${pontos.join("L")}`;
}

function Crespo({ tons }: Desenho) {
  const acaso = (i: number) => Math.abs(Math.sin(i * 78.233 + 4.1) * 43758.5453) % 1;
  return Array.from({ length: 560 }, (_, i) => {
    const a = acaso(i) * Math.PI * 2;
    const r = 90 * Math.sqrt(acaso(i + 900));
    const x = n(150 + r * 1.06 * Math.cos(a));
    const y = n(112 + r * 0.96 * Math.sin(a));
    // Os cachinhos de cima pegam mais luz.
    const tom = tons[Math.min(4, Math.floor(acaso(i + 300) * 3 + (y < 90 ? 2 : 0)))];
    return <circle key={i} cx={x} cy={y} r={n(3 + acaso(i + 50) * 3.4)} fill="none" stroke={tom} strokeWidth="2.4" />;
  });
}

export function Cabelo({ desenho }: { desenho: Desenho }) {
  const total = desenho.tipo === "cachos" ? 64 : 96;
  return (
    <svg viewBox="0 0 300 300" aria-hidden="true" focusable="false">
      <rect width="300" height="300" fill={desenho.fundo} />
      <circle cx="236" cy="54" r="96" fill="#ffd9c8" opacity="0.16" />
      <circle cx="236" cy="54" r="56" fill="#ffd9c8" opacity="0.16" />
      <path d="M128 150h44v52c0 16 24 24 60 34 26 8 36 30 38 64H30c2-34 12-56 38-64 36-10 60-18 60-34z" fill={desenho.pele} />
      <path d="M68 240c26-8 40-11 48-15 20 18 48 18 68 0 8 4 22 7 48 15 26 8 38 30 40 60H28c2-30 14-52 40-60z" fill={desenho.roupa} />
      {desenho.tipo === "crespo" ? (
        <>
          <ellipse cx="150" cy="112" rx="92" ry="84" fill={desenho.tons[0]} />
          <Crespo {...desenho} />
        </>
      ) : (
        <g fill="none" strokeWidth={desenho.tipo === "cachos" ? 4.6 : 3} strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="150" cy="112" rx="58" ry="60" fill={desenho.tons[0]} />
          {Array.from({ length: total }, (_, k) => (k * 37) % total).map((i) => (
            <path key={i} d={fio(i, total, desenho)} stroke={desenho.tons[(i * 3 + (i % 7)) % 5]} />
          ))}
        </g>
      )}
    </svg>
  );
}
