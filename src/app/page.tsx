import Image from "next/image";
import { Agenda } from "@/componentes/Agenda";
import { Escolha } from "@/componentes/Escolha";
import { Espelho } from "@/componentes/Espelho";
import { Tranca } from "@/componentes/Tranca";
import { duvidas, horarioEscrito, profissional, salao } from "@/dados/salao";

export default function Pagina() {
  return (
    <>
      {salao.avisoDemonstracao && <p className="aviso">{salao.avisoDemonstracao}</p>}

      <header className="abertura">
        <div className="topo">
          <p className="marca">
            {salao.nome} <span>{salao.cidade}</span>
          </p>
          <a href="#catalogo">Agendar</a>
        </div>
        <div className="abertura-texto">
          <h1>{profissional.titulo}</h1>
          <p>{profissional.apresentacao}</p>
        </div>
        <Espelho />
      </header>

      <main>
        <section className="historia" aria-labelledby="titulo-historia">
          <Tranca />
          <div>
            <h2 id="titulo-historia">{profissional.historia.titulo}</h2>
            {profissional.historia.partes.map((parte) => (
              <p key={parte}>{parte}</p>
            ))}
            <p className="assina">{profissional.nome}</p>
          </div>
        </section>

        <section className="catalogo" id="catalogo" aria-labelledby="titulo-catalogo">
          <div className="catalogo-texto">
            <h2 id="titulo-catalogo">{salao.chamada}</h2>
            <p>{salao.apresentacao}</p>
          </div>
          <Escolha />
        </section>

        <section className="agenda" id="agenda" aria-labelledby="titulo-agenda">
          <Agenda />
        </section>

        <section className="duvidas" aria-labelledby="titulo-duvidas">
          <h2 id="titulo-duvidas">Antes de marcar</h2>
          <div>
            {duvidas.map((d) => (
              <details key={d.pergunta}>
                <summary>{d.pergunta}</summary>
                <p>{d.resposta}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="visita" aria-labelledby="titulo-visita">
          <Image src={salao.foto} alt="" width={1024} height={1536} sizes="(max-width: 859px) 100vw, 50vw" />
          <div>
            <h2 id="titulo-visita">A cadeira fica te esperando</h2>
            <address>
              {salao.endereco.map((linha) => (
                <span key={linha}>{linha}</span>
              ))}
            </address>
            <dl>
              {horarioEscrito.map(([dia, horas]) => (
                <div key={dia}>
                  <dt>{dia}</dt>
                  <dd>{horas}</dd>
                </div>
              ))}
            </dl>
            {salao.mapa && (
              <a className="botao" href={salao.mapa} target="_blank" rel="noopener noreferrer">
                Abrir no mapa
              </a>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
