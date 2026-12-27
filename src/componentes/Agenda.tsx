"use client";

// Escolher dia e período. Só aparecem livres os horários em que o tempo dos serviços cabe.
// Isso não reserva nada: a mensagem pergunta e o salão confirma pelo WhatsApp.

import { useState, useSyncExternalStore } from "react";
import { periodos, profissional, salao, servicos } from "@/dados/salao";
import { cabe, diaPorExtenso, emHoras, hojeAqui, juntar, mesCurto, montarMensagem, proximosDias, resumir } from "@/lib/agenda";
import { useEscolha } from "@/lib/useEscolha";

const parado = () => () => {};

export function Agenda() {
  // A data só é lida no celular da pessoa; a página pronta não guarda o dia em que foi publicada.
  const hoje = useSyncExternalStore(parado, () => hojeAqui(), () => "");
  const { ids } = useEscolha();
  const [dia, setDia] = useState("");
  const [periodo, setPeriodo] = useState("");
  const [copiada, setCopiada] = useState("");

  const escolhidos = servicos.filter((s) => ids.includes(s.id));
  const { minutos } = resumir(escolhidos);
  const temServico = minutos > 0;
  const livre = (d: string, comeca: number) => temServico && cabe(d, comeca, minutos, hoje);
  const diaLivre = (d: string) => periodos.some((p) => livre(d, p.comeca));

  // Se a pessoa trocar os serviços e o horário não couber mais, a escolha deixa de valer.
  const diaCerto = dia && diaLivre(dia) ? dia : "";
  const parte = periodos.find((p) => p.id === periodo && diaCerto && livre(diaCerto, p.comeca));
  const mensagem = parte ? montarMensagem(escolhidos, diaCerto, parte.frase, profissional.nome) : "";

  async function copiar() {
    try {
      await navigator.clipboard.writeText(mensagem);
      setCopiada(mensagem);
    } catch {
      setCopiada("");
    }
  }

  return (
    <>
      <div className="agenda-topo">
        <h2 id="titulo-agenda" tabIndex={-1}>
          Que dia fica bom?
        </h2>
        <p className="pedido">
          {temServico ? (
            `${juntar(escolhidos.map((s) => s.nome))}: ${emHoras(minutos)} na cadeira.`
          ) : (
            <>
              Primeiro, <a href="#catalogo">escolha um serviço</a>. Os dias livres dependem do tempo dele.
            </>
          )}
        </p>
      </div>

      <div>
        <h3 id="rotulo-dia">Dia</h3>
        <div className="dias" data-espera={!temServico} role="group" aria-labelledby="rotulo-dia">
          {["ter", "qua", "qui", "sex", "sáb"].map((nome) => (
            <span key={nome} aria-hidden="true">
              {nome}
            </span>
          ))}
          {hoje &&
            proximosDias(hoje).map((d) => (
              <button key={d} type="button" disabled={!diaLivre(d)} aria-label={diaPorExtenso(d)} aria-pressed={d === diaCerto} onClick={() => setDia(d)}>
                {Number(d.slice(8))}
                <small>{mesCurto(d)}</small>
              </button>
            ))}
        </div>

        <h3 id="rotulo-periodo">Período</h3>
        <div className="periodos" role="group" aria-labelledby="rotulo-periodo">
          {periodos.map((p) => {
            const pode = Boolean(diaCerto) && livre(diaCerto, p.comeca);
            return (
              <button key={p.id} type="button" disabled={!pode} aria-pressed={p === parte} onClick={() => setPeriodo(p.id)}>
                {p.nome}
                <small>
                  {!diaCerto ? "Escolha o dia" : pode ? `${p.comeca} h às ${emHoras(p.comeca * 60 + minutos)}` : `Não cabem ${emHoras(minutos)}`}
                </small>
              </button>
            );
          })}
        </div>
      </div>

      <div className="recado" aria-live="polite">
        {mensagem ? (
          <>
            <p>Sua mensagem está pronta:</p>
            <blockquote>{mensagem}</blockquote>
            {salao.whatsapp ? (
              <a className="botao" href={`https://wa.me/${salao.whatsapp}?text=${encodeURIComponent(mensagem)}`} target="_blank" rel="noopener noreferrer">
                Enviar pelo WhatsApp
              </a>
            ) : (
              <>
                <button type="button" className="botao" onClick={copiar}>
                  {copiada === mensagem ? "Mensagem copiada" : "Copiar mensagem"}
                </button>
                <p className="nota">Demonstração: no site de verdade, este botão abre o WhatsApp do salão.</p>
              </>
            )}
          </>
        ) : (
          <p>Escolha o dia e o período. A mensagem para o WhatsApp aparece aqui, pronta para enviar.</p>
        )}
      </div>
    </>
  );
}
