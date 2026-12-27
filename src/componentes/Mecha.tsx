// A mecha de cabelo que mede o tempo. Ela é desenhada inteira e desce: quanto mais tempo, mais aparece.

const LARGURA = 120;
const ALTURA = 1000;
const FIOS = 46;

const n = (v: number) => Number(v.toFixed(1));

// Um fio: segue a onda da mecha e se junta aos outros na ponta.
function fio(i: number) {
  const lado = (i / (FIOS - 1)) * 2 - 1; // -1 à esquerda, 1 à direita
  const pontos: string[] = [];
  const fim = ALTURA - 8 - Math.abs(Math.sin(i * 12.9)) * 150 * (0.35 + Math.abs(lado));
  for (let y = -20; y <= fim; y += 14) {
    const t = y / ALTURA;
    const abre = y > ALTURA - 230 ? Math.max(0, (ALTURA - y) / 230) ** 0.8 : 1;
    const cacho = Math.sin(t * 15 + 0.6);
    const onda = cacho * 15 * Math.min(1, 0.35 + t);
    const largura = 25 * (0.72 + 0.28 * Math.cos(t * 30 + 1.2)) * (0.04 + 0.96 * abre);
    pontos.push(`${n(LARGURA / 2 + onda + lado * largura + Math.sin(i * 7.7 + y * 0.02) * 1.6 * abre)} ${y}`);
  }
  return `M${pontos.join("L")}`;
}

const fios = Array.from({ length: FIOS }, (_, i) => ({ d: fio(i), tom: (i * 7) % 5, claro: [3, 4, 11, 12, 13, 21, 22, 30, 31, 32, 40, 41].includes(i) }));

export function Mecha({ mechas, cor }: { mechas: boolean; cor: boolean }) {
  return (
    <svg viewBox={`0 0 ${LARGURA} ${ALTURA}`} aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMax slice">
      <g className="fios">
        {fios.map((f, i) => (
          <path key={i} d={f.d} className={`tom-${f.tom}`} />
        ))}
      </g>
      <g className="fios fios-cor" data-visivel={cor}>
        {fios.map((f, i) => (
          <path key={i} d={f.d} className={`cereja-${f.tom}`} />
        ))}
      </g>
      <g className="fios fios-claros" data-visivel={mechas}>
        {fios.filter((f) => f.claro).map((f, i) => (
          <path key={i} d={f.d} />
        ))}
      </g>
    </svg>
  );
}
