// Dados do salão. Troque aqui nomes, preços, tempos e contato.

export const salao = {
  nome: "Madeixa",
  cidade: "Santo André",
  chamada: "Quanto tempo você tem?",
  apresentacao: "Escolha os serviços e veja quanto demora e quanto custa.",

  // Número com 55 + DDD, só dígitos. Vazio = demonstração: mostra a mensagem, mas não abre o WhatsApp.
  whatsapp: "",

  // Deixe vazio ("") no site de verdade.
  avisoDemonstracao: "Demonstração: salão fictício. Não recebe agendamentos.",
};

export type Servico = {
  id: string; // sem espaço e sem acento, nunca repetido
  nome: string;
  detalhe: string;
  minutos: number;
  preco: number; // em reais
  aPartirDe?: boolean; // preço que depende do cabelo
  efeito?: "mechas" | "cor"; // muda a cor da mecha do desenho
};

export const servicos: Servico[] = [
  { id: "corte", nome: "Corte", detalhe: "Com lavagem", minutos: 60, preco: 90 },
  { id: "escova", nome: "Escova", detalhe: "Lisa ou modelada", minutos: 45, preco: 60 },
  { id: "hidratacao", nome: "Hidratação", detalhe: "Com massagem", minutos: 45, preco: 80 },
  { id: "coloracao", nome: "Coloração", detalhe: "Raiz ou cabelo todo", minutos: 90, preco: 150, aPartirDe: true, efeito: "cor" },
  { id: "mechas", nome: "Mechas", detalhe: "Com tonalização", minutos: 210, preco: 420, aPartirDe: true, efeito: "mechas" },
  { id: "manicure", nome: "Manicure", detalhe: "Esmaltação comum", minutos: 45, preco: 35 },
  { id: "sobrancelha", nome: "Sobrancelha", detalhe: "Design com pinça", minutos: 30, preco: 45 },
];
