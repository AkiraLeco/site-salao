// Trança com os cabelos das três irmãs: liso, cacheado e crespo.
// Uma volta é desenhada uma vez e repetida; só a última afina na ponta.

const PASSOS = 45; // passos em uma volta completa
const VOLTA = 186; // altura de uma volta
const VOLTAS = 9;
const n = (v: number) => Number(v.toFixed(1));

const irmas = [
  ["#7a3a1b", "#d9672f", "#f2a35c"],
  ["#4a2716", "#8a5128", "#b9783f"],
  ["#17110f", "#3a2b25", "#5d4a41"],
];

function volta(ponta: boolean) {
  const pedacos: { d: string; z: number; cor: string; largura: number; ordem: number }[] = [];
  const angulo = (p: number, k: number) => (2 * Math.PI * p) / PASSOS + (k * 2 * Math.PI) / 3;
  const afina = (p: number) => (ponta ? Math.max(0.1, Math.min(1, (PASSOS - p) / 30)) : 1);
  for (let k = 0; k < 3; k++) {
    const ponto = (p: number, desvio: number) =>
      `${n(80 + (Math.sin(angulo(p, k)) * 34 + desvio) * afina(p))} ${n((p / PASSOS) * VOLTA)}`;
    for (let p = 0; p < PASSOS; p++) {
      [[0, 34, 0], [-9, 5, 1], [-3, 4, 2], [4, 5, 1], [10, 4, 2]].forEach(([desvio, largura, tom], ordem) => {
        pedacos.push({
          d: `M${ponto(p, desvio)}L${ponto(p + 1.35, desvio)}`,
          z: Math.round(Math.sin(2 * angulo(p, k)) * 6),
          cor: irmas[k][tom],
          largura: n(largura * afina(p)),
          ordem,
        });
      });
    }
  }
  pedacos.sort((a, b) => a.z - b.z || a.ordem - b.ordem);
  return pedacos.map((p, i) => <path key={i} d={p.d} stroke={p.cor} strokeWidth={p.largura} strokeLinecap="round" />);
}

export function Tranca() {
  return (
    <div className="tranca">
      <svg viewBox={`0 0 160 ${VOLTA * VOLTAS + 14}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
        <defs>
          <g id="volta-da-tranca">{volta(false)}</g>
        </defs>
        {Array.from({ length: VOLTAS - 1 }, (_, i) => (
          <use key={i} href="#volta-da-tranca" y={i * VOLTA} />
        ))}
        <g transform={`translate(0 ${(VOLTAS - 1) * VOLTA})`}>{volta(true)}</g>
      </svg>
    </div>
  );
}
