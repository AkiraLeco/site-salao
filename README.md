# Madeixa

Site de um salão de beleza **fictício**, criado para demonstração. Não recebe agendamentos, e as fotos foram feitas com IA.

**Ver online:** https://madeixa-nine.vercel.app

## O que ele faz

- Mostra os trabalhos e a história da profissional antes do catálogo.
- Soma o tempo e o preço dos serviços escolhidos.
- Só libera os dias e períodos em que o serviço cabe no horário do salão.
- Monta a mensagem de agendamento para o WhatsApp.

## Como rodar

```bash
npm install
npm run dev    # abre em http://localhost:3000
npm test       # testa as contas de tempo, preço e dias
```

## Onde trocar as informações

Tudo fica em `src/dados/salao.ts`: nome, serviços, preços, horários, endereço, dúvidas e fotos.

- `whatsapp`: número com 55 e DDD, só com dígitos. Vazio, o site fica em modo de demonstração.
- `avisoDemonstracao`: deixe vazio em um site de verdade.
- Fotos: salve em `public/fotos`.

Feito com Next.js, React e TypeScript.
