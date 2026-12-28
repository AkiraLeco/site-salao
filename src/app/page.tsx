import Image from "next/image";
import { Agenda } from "@/componentes/Agenda";
import { Escolha } from "@/componentes/Escolha";
import { Espelho } from "@/componentes/Espelho";
import { Topo } from "@/componentes/Topo";
import { Tranca } from "@/componentes/Tranca";
import { duvidas, horarioEscrito, profissional, salao, servicos } from "@/dados/salao";

export default function Pagina() {
  return (
    <>
      {salao.avisoDemonstracao && <p className="aviso">{salao.avisoDemonstracao}</p>}

      <Topo
        marca={salao.nome}
        links={[["Trabalhos", "#trabalhos"], ["História", "#historia"], ["Serviços", "#catalogo"], ["Dúvidas", "#duvidas"], ["Visita", "#visita"]]}
        acao={["Agendar", "#catalogo"]}
      />

      <header className="capa" id="inicio">
        <Image className="capa-foto" src="/fotos/mechas.webp" alt="" width={640} height={640} sizes="(max-width: 959px) 100vw, 60vw" loading="eager" />
        <div className="capa-texto">
          <p className="rotulo">Salão em {salao.cidade}</p>
          <h1 className="capa-titulo">
            {profissional.titulo[0]} <span>{profissional.titulo[1]}</span>
          </h1>
          <p className="capa-frase">{profissional.apresentacao}</p>
          <div className="capa-botoes">
            <a href="#catalogo">Agendar horário</a>
            <a href="#trabalhos">Ver trabalhos</a>
          </div>
          <ul className="capa-fatos">
            <li><strong>{servicos.length} serviços</strong><span>com preço e tempo</span></li>
            <li><strong>Uma cadeira</strong><span>só você no salão</span></li>
            <li><strong>Ter a sáb</strong><span>a partir das 9 h</span></li>
          </ul>
        </div>
      </header>

      <main>
        <section className="abertura" id="trabalhos" aria-labelledby="titulo-trabalhos">
          <div className="abertura-texto surge">
            <p className="rotulo">Trabalhos</p>
            <h2 id="titulo-trabalhos">Escolha um cabelo no espelho</h2>
            <p>Gostou de um? Toque em “Quero parecido”, e os serviços já ficam marcados para você.</p>
          </div>
          <Espelho />
        </section>

        <section className="historia" id="historia" aria-labelledby="titulo-historia">
          <Tranca />
          <div>
            <p className="rotulo">Nossa história</p>
            <h2 id="titulo-historia">{profissional.historia.titulo}</h2>
            {profissional.historia.partes.map((parte) => (
              <p key={parte}>{parte}</p>
            ))}
            <p className="assina">{profissional.nome}</p>
          </div>
        </section>

        <section className="catalogo" id="catalogo" aria-labelledby="titulo-catalogo">
          <div className="catalogo-texto">
            <p className="rotulo">Serviços</p>
            <h2 id="titulo-catalogo">{salao.chamada}</h2>
            <p>{salao.apresentacao}</p>
          </div>
          <Escolha />
        </section>

        <section className="agenda" id="agenda" aria-labelledby="titulo-agenda">
          <Agenda />
        </section>

        <section className="duvidas" id="duvidas" aria-labelledby="titulo-duvidas">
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

        <section className="visita" id="visita" aria-labelledby="titulo-visita">
          <Image src={salao.foto} alt="" width={1024} height={1536} sizes="(max-width: 859px) 100vw, 50vw" />
          <div>
            <p className="rotulo">Visita</p>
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

      <footer className="rodape">
        <p>
          Site criado por <a href="https://leandroakira.netlify.app">Leandro Akira</a>
        </p>
      </footer>
    </>
  );
}
