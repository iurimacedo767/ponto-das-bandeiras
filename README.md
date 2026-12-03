# Ponto das Bandeiras

Site do restaurante Ponto das Bandeiras (Rua Campos Sales, 681, Barueri, SP), com cardápio digital, pedidos pelo WhatsApp e localização.

Projeto estático feito com [Vite](https://vitejs.dev/), em HTML, CSS e JavaScript puro, sem framework.

## Requisitos

- [Node.js](https://nodejs.org/) 18 ou superior (inclui o npm)

## Como rodar no computador

```bash
npm install
npm run dev
```

Abra o endereço mostrado no terminal (normalmente http://localhost:5173).

## Gerar a versão de produção

```bash
npm run build
npm run preview
```

Os arquivos finais ficam na pasta `dist/`.

## Estrutura

```
Ponto-das-Bandeiras/
├── index.html          # estrutura da página
├── package.json
├── vite.config.js
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── fritas.jpg  # foto real da batata frita (início)
│       └── salao.jpg   # foto real do salão (seção Sobre)
└── src/
    ├── main.js         # cardápio, abas, pedidos no WhatsApp e animações
    └── style.css       # todo o visual do site
```

## Onde editar

- **Cardápio e preços:** array `MENU` em `src/main.js` (a picanha do destaque também está em `index.html`, no atributo `data-o`).
- **Telefone do WhatsApp:** procure por `5511949412958` em `index.html` e `src/main.js`.
- **Horários e endereço:** seção `#visite` em `index.html`.
- **Cores:** variáveis no começo de `src/style.css` (`--wine`, `--gold` e outras).
- **Fotos:** substitua os arquivos em `public/images/` mantendo os nomes.

## Publicar com GitHub e Vercel

1. Crie um repositório no GitHub e envie a pasta do projeto (`node_modules` e `dist` já estão no `.gitignore`).
2. Na [Vercel](https://vercel.com), escolha **Add New, Project** e importe o repositório.
3. A Vercel detecta o Vite sozinha: comando de build `npm run build` e pasta de saída `dist`. Clique em **Deploy**.

## Pendências de conteúdo para confirmar com o proprietário

- Horário de abertura aos sábados e horário de domingo (hoje o site mostra "fecha à 01h" no sábado e "consulte pelo WhatsApp" no domingo).
- Preço do Baião de dois G (R$30,00, igual ao P no cardápio original).
- Perfil do Instagram, ainda não informado.

## Mapa

A seção de localização usa um cartão estilizado que abre o Google Maps. Para um mapa interativo na hospedagem definitiva, troque o cartão `.map` em `index.html` por:

```html
<iframe title="Mapa do Ponto das Bandeiras" loading="lazy" style="border:0;width:100%;min-height:480px;border-radius:22px"
  src="https://www.google.com/maps?q=Rua+Campos+Sales%2C+681%2C+Barueri%2C+SP%2C+06401-000&output=embed"></iframe>
```
