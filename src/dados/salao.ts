// Dados do salão. Troque aqui nomes, preços, tempos e contato.

export const salao = {
  nome: "Madeixa",
  cidade: "Santo André",
  chamada: "Quanto tempo você tem?",
  apresentacao: "Escolha os serviços e veja quanto demora e quanto custa.",

  // Número com 55 + DDD, só dígitos. Vazio = demonstração: mostra a mensagem, mas não abre o WhatsApp.
  whatsapp: "",

  // Deixe vazio ("") no site de verdade.
  avisoDemonstracao: "Demonstração: salão fictício, fotos feitas com IA. Não recebe agendamentos.",

  endereco: ["Rua Exemplo, 120", "Centro, Santo André"],
  mapa: "", // link do Google Maps. Vazio = não mostra o botão.
  foto: "/fotos/ambiente.webp",
};

// Horário de cada dia: 0 é domingo, 6 é sábado. Dia que não está aqui fica fechado.
export const horario: Record<number, { abre: number; fecha: number }> = {
  2: { abre: 9, fecha: 18 },
  3: { abre: 9, fecha: 18 },
  4: { abre: 9, fecha: 18 },
  5: { abre: 9, fecha: 18 },
  6: { abre: 9, fecha: 16 },
};
export const horarioEscrito = [
  ["Terça a sexta", "9 h às 18 h"],
  ["Sábado", "9 h às 16 h"],
  ["Domingo e segunda", "fechado"],
];
export const feriados = ["01-01", "12-25"]; // mês-dia, fechado todo ano

export const periodos = [
  { id: "manha", nome: "Manhã", comeca: 9, frase: "de manhã" },
  { id: "tarde", nome: "Tarde", comeca: 13, frase: "à tarde" },
];

export const duvidas = [
  { pergunta: "O preço pode mudar na hora?", resposta: "Nos serviços com \"a partir de\", ele depende do comprimento e da quantidade de cabelo. Eu olho, digo o valor final e só começo depois do seu sim." },
  { pergunta: "Meu cabelo aguenta química?", resposta: "Faço um teste em uma mecha escondida antes. Se ela não aguentar, eu não faço, e mostro o que dá para fazer no lugar." },
  { pergunta: "E se eu precisar desmarcar?", resposta: "Me avise até o dia anterior e a gente escolhe outra data, sem custo." },
  { pergunta: "Como eu pago?", resposta: "Pix, cartão ou dinheiro, no fim do atendimento." },
];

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

// Abertura: quem é a profissional.
export const profissional = {
  nome: "Dora",
  titulo: ["Um cabelo por vez,", "sem pressa."], // a segunda parte sai colorida
  apresentacao: "Sou a Dora. Corto, pinto e cuido de cabelo em Santo André, com o preço combinado antes.",
  historia: {
    titulo: "Aprendi com três cabelos diferentes",
    partes: [
      "Comecei na cozinha de casa, cortando o cabelo das minhas irmãs. Uma tem cabelo liso, outra tem cachos e a mais nova é crespa. O que dava certo em uma dava errado na outra.",
      "Depois trabalhei em salão grande, com hora apertada e três clientes ao mesmo tempo. Vi muita gente sair com um cabelo bonito no dia e impossível de arrumar em casa.",
      "Abri o Madeixa para fazer o contrário. Atendo uma pessoa por vez, explico o que vou fazer e só começo depois de combinar o preço.",
    ],
  },
};

// Trabalhos do espelho. "servicos" são os ids da lista acima: o botão "Quero parecido" já marca todos.
// Para usar foto: salve em public/fotos e preencha  foto: "/fotos/nome.webp".
export type Desenho = { tipo: "liso" | "ondas" | "cachos" | "crespo"; tons: string[]; fundo: string; pele: string; roupa: string; ate: number };
export type Trabalho = { id: string; nome: string; conta: string; servicos: string[]; foto?: string; desenho: Desenho };

export const trabalhos: Trabalho[] = [
  {
    id: "mechas", nome: "Mechas em cabelo ondulado",
    foto: "/fotos/mechas.webp",
    conta: "Clareei só onde o sol bateria. A raiz cresce sem marcar.",
    servicos: ["corte", "mechas"],
    desenho: { tipo: "ondas", tons: ["#7a4a24", "#b87a3c", "#f2cf8d", "#d9a35c", "#ffe3ad"], fundo: "#6d2f28", pele: "#d99b78", roupa: "#0f4038", ate: 262 },
  },
  {
    id: "cereja", nome: "Coloração cereja",
    foto: "/fotos/cereja.webp",
    conta: "Ela queria mudar tudo, menos o comprimento.",
    servicos: ["coloracao", "escova"],
    desenho: { tipo: "liso", tons: ["#4d0d1b", "#8f1a32", "#c93b4d", "#6e1326", "#b02a40"], fundo: "#1d6a5b", pele: "#efc3a6", roupa: "#ffe1d6", ate: 292 },
  },
  {
    id: "cachos", nome: "Cachos definidos",
    foto: "/fotos/cachos.webp",
    conta: "Corte feito com o cabelo seco, cacho por cacho.",
    servicos: ["corte", "hidratacao"],
    desenho: { tipo: "cachos", tons: ["#2c1710", "#5a3018", "#8a5128", "#43230f", "#74411f"], fundo: "#b9604a", pele: "#a8683f", roupa: "#f7bd72", ate: 250 },
  },
  {
    id: "reto", nome: "Corte reto, na altura do ombro",
    foto: "/fotos/reto.webp",
    conta: "Seca sozinho e fica no lugar.",
    servicos: ["corte"],
    desenho: { tipo: "liso", tons: ["#3a2217", "#5e3a26", "#7d5237", "#4a2c1d", "#8f6243"], fundo: "#28574f", pele: "#e8b592", roupa: "#d9672f", ate: 208 },
  },
  {
    id: "ondas", nome: "Escova com ondas largas",
    foto: "/fotos/ondas.webp",
    conta: "Para uma formatura. Durou a festa inteira.",
    servicos: ["hidratacao", "escova"],
    desenho: { tipo: "ondas", tons: ["#1f1310", "#3a231b", "#573628", "#2b1a14", "#6b4636"], fundo: "#28574f", pele: "#d99b78", roupa: "#ffe1d6", ate: 292 },
  },
  {
    id: "crespo", nome: "Volume no crespo",
    foto: "/fotos/crespo.webp",
    conta: "Hidratação e forma. O volume é todo dela.",
    servicos: ["corte", "hidratacao"],
    desenho: { tipo: "crespo", tons: ["#15100e", "#2c211c", "#43332b", "#1f1714", "#54423a"], fundo: "#d98a72", pele: "#6f4229", roupa: "#ffe1d6", ate: 196 },
  },
];
