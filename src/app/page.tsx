import { Escolha } from "@/componentes/Escolha";
import { Espelho } from "@/componentes/Espelho";
import { Tranca } from "@/componentes/Tranca";
import { profissional, salao } from "@/dados/salao";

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
      </main>
    </>
  );
}
