import { Escolha } from "@/componentes/Escolha";
import { salao } from "@/dados/salao";

export default function Pagina() {
  return (
    <>
      {salao.avisoDemonstracao && <p className="aviso">{salao.avisoDemonstracao}</p>}
      <main className="abertura">
        <div className="abertura-texto">
          <p className="marca">
            {salao.nome} <span>{salao.cidade}</span>
          </p>
          <h1>{salao.chamada}</h1>
          <p>{salao.apresentacao}</p>
        </div>
        <Escolha />
      </main>
    </>
  );
}
