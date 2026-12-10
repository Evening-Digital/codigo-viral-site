# Site de vendas do Código Viral

> **Versão 8 (06/12/2026).** Produto: **Código Viral** (o repositório e o endereço continuam
> `supervideo-site`). A página foi refeita no molde de maquina.igorhenrique.com, mantendo a
> identidade "Maré" (escuro + ciano, o mar em canvas). Folha de estilo nova (`css/site.css`),
> títulos em peso médio com uma palavra em itálico serifado (Instrument Serif), botões em pílula.
> Dez seções: topo com a VSL vertical (media/vsl.mp4), a onda da vez, você pede (conversa simulada + 3
> passos), na prática (linha de montagem + "Funciona com"), formatos (seção clara, uma vaga 9:16
> e seis fichas), como se ganha, o que trava (+ cartão de virada), o que você precisa e a
> oferta, perguntas (seção clara) e fechamento. Não há barra no alto; a barra fixa de baixo fica.
> **Versão 9:** o destaque ficou mais suave (o ciano `#6AD3DF` sobra para botões e detalhes; as
> palavras em destaque, o preço e o "2026" ficaram em branco-espuma), entrou a seção "O que ele
> faz" (seis telinhas animadas em CSS) e a conversa simulada ganhou a prévia e a aprovação.
> **Não há nenhum vídeo na página:** as duas vagas estão marcadas no HTML com o comentário
> `VAGA` (a `.aparelho` do topo e a `.vitrine__cel` dos formatos).
> **Versão 10 (08/12/2026):** paleta preto e branco (a marca da Evening Digital), no molde da
> Máquina de Reels: fundo `#070708`, seções claras em branco, Inter Tight com a palavra em
> destaque em Instrument Serif dentro de uma "caixa de seleção" azul (`--sel`), e botões verdes
> (`--acao`). O mar continua, em linhas brancas. "Formatos" virou um carrossel de 7 vídeos (o do
> meio toca e, no fim, passa para o próximo; os slides ficam em `.slide` com `data-src`). A
> conversa de "Como funciona" alterna entre o visual do Claude e o do ChatGPT a cada volta, com
> botões para escolher um dos dois.
> **Versão 10.1:** só a marca dona (Evening Digital) é preto e branco; o produto tem cor. O ciano
> `#6AD3DF` voltou para tudo que é onda (o mar, "A onda da vez", o ícone das etiquetas); verde para
> dinheiro e decisão; cada telinha de "O que ele faz" tem a sua cor (`--sol`, `--rosa`, `--lilas`,
> `--laranja`); amarelo na virada. Os ícones do Claude e do ChatGPT são os oficiais (caminhos do
> Simple Icons 16.40.0), no sprite como `#i-claude` e `#i-openai`.
> **Versão 10.2 (09/12/2026):** oitavo formato no carrossel, "Animais falantes". O exemplo
> `media/exemplos/animais.mp4` **não foi feito com o Código Viral**: é a demonstração do Google
> Veo 3 "Owl and Badger" (marcada como domínio público no
> [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Veo_3_demo_Owl_and_Badger.webm)),
> cortada em 9:16 e legendada. Troque por uma cena própria quando houver acesso a uma IA de vídeo.
> A caixa amarela de "Aviso" embaixo do carrossel foi removida a pedido do dono: não recolocar.
> A página informa que esse formato usa IA generativa contratada à parte (carrossel, "o que você vai
> precisar", oferta, perguntas e rodapé). As capas do carrossel usam `data-poster` e só baixam
> quando a seção se aproxima.
> O que está abaixo descreve a versão 6 e vale só como histórico.

Uma página estática: HTML, CSS e um JavaScript pequeno já compilado em `js/app/`. Funciona em
qualquer hospedagem de arquivos (GitHub Pages, Netlify, Vercel, Cloudflare Pages), sem servidor.

Esta é a **versão 6.2**, conceito "Maré" (escuro e ciano), com a copy e a oferta enxugadas a
partir da análise de uma página de referência (`fontes/referencia-maquina-de-reels.md`). O storytelling (as 12 seções, a ordem
e os textos aprovados) vem do briefing; o design é novo. Ficam guardados em `fontes/`: a versão 5
(`versao-5/`), o conceito B "No ar", que não foi o escolhido (`versao-6-b/`), as referências
(`referencias-v6.md`) e os dois protótipos de topo (`prototipos-v6/`).

## A ideia

O mar do texto vira o cenário. No topo, um mar desenhado em linhas ciano, com um celular subindo
na crista: dentro dele o pedido é digitado, as etapas se marcam e o vídeo começa a tocar. No alto,
uma linha ciano avança com a rolagem e diz em qual das 12 seções a pessoa está. O mar volta atrás
do chamado final. O preço e o botão ficam numa barra fixa embaixo, que aparece quando o botão do
topo sai da tela e some quando o botão da oferta está à vista.

Fundo de água funda, texto claro, ciano como única cor de ação, coral só para o que é negado.
Fonte Archivo (Google Fonts), larga e em caixa normal nos títulos.

## A ordem (versão 6.3)

A ordem foi refeita para quem chega de um anúncio sem conhecer o assunto: primeiro a onda e o
dinheiro, depois o que trava, depois o produto. São 13 seções, nesta ordem: topo, a onda da vez,
como se ganha, o que trava, "Você pede. Ela faz o vídeo." (agora seção própria, com a frase que
diz o que a SuperVideo é), feito com ela, como funciona, o que você leva, a conta, oferta, para
quem é, perguntas e fechamento. A tabela abaixo descreve cada seção, ainda com a numeração do
briefing.

## O que se mexe sozinho (versão 6.4)

A página foi pensada para parecer um vídeo: quase toda seção tem algo em movimento.

- Faixa de palavras correndo logo abaixo do topo, e os nichos numa faixa que corre ao contrário.
- Uma linha de onda que corre na borda de cima das seções de fundo mais claro.
- As telinhas dos cartões de dor: a agulha do editor anda, o relógio gira, o recibo "cobra".
- A demonstração "Você pede" troca de pedido sozinha, em ciclo, até alguém tocar numa ficha.
- Os quatro passos se acendem em sequência, e a "linha de montagem" logo abaixo mostra roteiro,
  narração, animação, legenda e trilha sendo montados até "Vídeo pronto".
- Os formatos passam sozinhos: a ficha ativa enche e dá a vez à próxima, até alguém tocar.
- Títulos entram ao rolar, "200 bilhões" conta, os itens da oferta entram em fila, o selo gira.
- Onde o navegador permite, o "2026" e os cartões grandes crescem presos à rolagem.

Cada seção só anima enquanto está na tela (classe `.parado`, posta pelo JavaScript). Com
"menos movimento" ou economia de dados nada disso roda e os ciclos automáticos não acontecem.
O bloco fica no fim do `css/site.css`, antes de "telas largas".

## A página, seção por seção

| # | Seção | A ideia visual |
|---|---|---|
| 1 | Topo | Texto centralizado, o celular na crista do mar logo abaixo (o pedido vira vídeo, marcado como acelerado) e o botão colado embaixo dele, na primeira tela do celular. |
| 2 | Por que você ainda não começou | Quatro cartões de dor, cada um com uma telinha desenhada e a objeção riscada; a virada e o primeiro botão. |
| 3 | A onda da vez | 2017, 2020 e 2023 com uma crista desenhada e a fonte de cada dado; 2026 num bloco de mar mais claro; depois a demonstração "Você pede. Ela faz o vídeo." numa janela de conversa com as três fases. |
| 4 | Feito com a SuperVideo | Um feed de três vídeos 9:16; toca o que está no meio. Os nichos em fichas. |
| 5 | Como funciona | Os requisitos primeiro (computador, Claude ou ChatGPT, dois programas grátis), depois quatro passos em cartões compactos. |
| 6 | Como se ganha dinheiro com vídeo | Linhas de maré que crescem: cada degrau é um marco de monetização, com a fonte; e o que as plataformas cortam. |
| 7 | O que você leva | Três diferenciais e cinco formatos em fichas numeradas, um palco por vez (vídeo, imagem ou desenho). |
| 8 | A conta | Três linhas: editor (por vídeo), ferramenta por assinatura e a SuperVideo (uma vez). |
| 9 | Oferta | Um cartão só: preço, parcelamento, botão, "Claude ou ChatGPT contratados à parte", "O que você recebe", selo de garantia e botão. |
| 10 | Para quem é e para quem não é | Dois blocos lado a lado. |
| 11 | Perguntas | Sete perguntas curtas; a primeira é "O que eu preciso ter?". |
| 12 | Fechamento | A frase final e o botão, com o mar de volta ao fundo; depois o rodapé com os avisos. |

Quem pede menos movimento (`prefers-reduced-motion`) ou usa economia de dados vê tudo no estado
final: o mar fica parado, nenhum vídeo toca sozinho e todos ganham controles.

```
site/
  index.html     a página
  config.js      preço, checkout, vendedor, contato, garantia, bônus: o único arquivo que você edita
  css/site.css   o visual
  js/app/app.js  JavaScript compilado a partir de ../site-src (não edite à mão)
  img/           ícone da marca
  media/         vídeos e imagens, todos feitos pela própria SuperVideo
  fontes/        referências, protótipos, versões anteriores (não vai para a hospedagem)
```

`css/scrollcraft.css` e `js/scrollcraft.js` são sobras da versão 5: a versão 6 não usa e podem
ser apagados.

## 1. Preencha os dados da loja

Abra `config.js`. Já estão preenchidos: `vendedor` (Evening Digital LTDA), `preco` (R$ 97) e
`precoAntigo` (R$ 449). Enquanto um campo obrigatório estiver vazio, a página mostra um aviso
tracejado `[PREENCHER: ...]` no lugar dele e o console do navegador lista o que falta.

Faltam hoje: `cnpj`, `endereco`, `contato` e `contatoLink`, `checkoutUrl`, `parcelamento`,
`garantia`, `garantiaInstalacao`, `bonus`, `bonusPrazo` e `entrega`. Sem `checkoutUrl`, os botões
só rolam até a oferta. Os pixels (`metaPixelId`, `tiktokPixelId`) só carregam se preenchidos.

Todos os botões usam o mesmo texto ("Quero o Código Viral"); troque em `botao` e `botaoBarra`.
A assinatura da IA aparece em quatro lugares: "o que você vai precisar", a linha miúda embaixo do
botão da oferta, duas perguntas e o rodapé. Onde ela não aparece, a página também não diz
"sem custo por vídeo".

## 2. Veja no seu computador

```
python -m http.server 8777 --directory site
```

e abra `http://localhost:8777`. Depois de mexer em CSS ou JS, aumente o `?v=` do arquivo no
`index.html`, senão o navegador mostra a versão antiga.

## 3. Mexer no código

O JavaScript fica em `../site-src/src/`, sem bibliotecas: `app.js` preenche os dados da loja e
liga classes; `mar.js` desenha o mar, faz a demonstração do topo e controla a barra fixa. Depois de editar:

```
cd site-src
npm install
npm run build
```

O build apaga `site/js/app/` e compila com esbuild (para só sobrescrever, rode o `esbuild` do
`package.json` sem a parte do `rmSync`). Os ícones são um sprite SVG escrito à mão no
começo do `index.html`. `sprite.mjs`, `src/cena.js` e as dependências `gsap` e `three` do
`package.json` são sobras da versão 5.

## 4. Publique

**Não publique sem aprovação.** A pasta `site/` é o repositório `Evening-Digital/codigo-viral-site`
(GitHub Pages, branch `main`). No ar está a versão 6.3; a 6.4 está só no disco.

Antes de publicar:

- Preencha o `config.js` e só então tire a linha `<meta name="robots" content="noindex">`.
- `site/.gitignore` deixa de fora `fontes/` e as mídias que a página não usa. A versão 6 usa
  `media/galeria/thumbnail.jpg`, que já saiu do `.gitignore`.
- Endereço: https://codigoviral.eveningdigital.com (arquivo `CNAME` aqui + registro CNAME `codigoviral` no Cloudflare, sem proxy; o DNS do domínio saiu da Hostinger em 08/12/2026). O `og:image` usa esse domínio.
- A fonte vem do Google Fonts. Para não carregar nada de terceiros (LGPD), baixe a família
  (licença OFL) e troque o `<link>` por um `@font-face` local.

## Desempenho medido

Lighthouse 12, celular 390 × 844, 4G simulada, servidor local sem compressão (05/12/2026):

| Medida | Valor |
|---|---|
| Nota de desempenho | 94 a 96 |
| Nota de acessibilidade | 100 |
| Primeira pintura (FCP) | 1,1 s |
| Maior elemento (LCP) | 2,0 s |
| Bloqueio de linha principal (TBT) | 180 a 270 ms |
| Mudança de layout (CLS) | 0,006 |
| Peso da primeira carga | 262 KiB |

A fonte só é pedida depois da primeira pintura (script curto no `<head>`), e o mar só começa a
se mexer depois que a página carregou, a 30 quadros por segundo e só enquanto está na tela. A
linha do preço no topo tem altura fixa para nada pular quando o `config.js` preenche os valores.

## Mídia

Tudo em `media/` foi feito com a SuperVideo. A página usa `galeria/explicador`,
`galeria/noticia-vertical` e `galeria/tipografia` (mp4 e jpg) como prova, e imagens paradas da
galeria nas abas de "O que você leva". Os vídeos horizontais ficaram de fora.

## Pendências

- Os três vídeos da galeria **não têm faixa de som**. O briefing pede prova "com som": é preciso
  renderizar de novo com narração e trilha.
- A gravação real de 30 a 60 segundos do pedido virando vídeo não existe. A demonstração da
  seção 3 é uma simulação, marcada na página como acelerada.
- Bônus, prazo dos bônus, garantia, parcelamento, CNPJ, contato e checkout: sem dados, nada foi
  inventado.
- A versão 6.4 está só no disco: no ar continua a 6.3 (commit `eea70d1`).
- A "linha de montagem" em "Como funciona" é uma ilustração (está escrito na página).
- As telinhas dos cartões de dor e os palcos "Multiplicar" e "Usar sem medo" são desenhos, não capturas.
- O preço do CapCut (R$ 87,90 por mês, consultado em 05/12/2026) pode variar por região; confira.
- As regras de monetização mudam; revise as fontes antes de publicar e a cada poucos meses.
