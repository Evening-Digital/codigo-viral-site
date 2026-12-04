# Site de vendas da SuperVideo

Uma página estática: HTML, CSS e um JavaScript já compilado em `js/app/`. Funciona em qualquer
hospedagem de arquivos (GitHub Pages, Netlify, Vercel, Cloudflare Pages ou a sua), sem servidor.

É uma página de vendas para quem quer ganhar dinheiro na internet e nunca editou um vídeo. A
promessa é uma frase só: **"A IA faz os vídeos em minutos. Você posta e monetiza."** O roteiro,
com as técnicas de venda, os limites de honestidade e as fontes sobre as regras das plataformas,
está em `fontes/roteiro-oferta.md`. Esta é a versão 5: o texto e a ordem das seções são os da
versão 4 (cópia em `fontes/versao-4/`); mudaram a forma e o movimento.

## A página, seção por seção

A direção é "uma frase, 90 telas": o que o visitante digita vira vídeo, e um vídeo por dia vira
uma parede de vídeos. Tema escuro, um acento ciano, fonte Archivo.

| Seção | O que acontece |
|---|---|
| 1. Topo | O pedido de exemplo é digitado sozinho, vira partículas que voam até a tela e formam o vídeo, que começa a tocar. Atrás, um campo de telas em profundidade. |
| 2. Por que agora | A seção fica parada na tela e troca três blocos enquanto a barra "Agora" encolhe perto da barra "Antes". |
| 3. Prova | Sete vídeos correm de lado com a rolagem, cada um com a frase que o gerou. |
| 4. Você não precisa | Cada item é riscado à mão quando aparece. |
| 5. Três passos | Os cartões se empilham no computador; o de trás escurece e recua. No celular, ficam um embaixo do outro. |
| 6. A conta | "A parede do mês": 30 dias de vídeos se acendem em 3D enquanto se rola; a régua de vídeos por dia muda a altura da parede e as contas. |
| 7. Oferta | A lista do que você leva entra em sequência; um traço desenha um círculo em volta do preço. |
| 8. Perguntas | Abrem e fecham com altura animada. |
| 9. Fim | A câmera recua de uma tela só até mostrar 90 vídeos, e o convite final aparece. |

Quem pede menos movimento no sistema (`prefers-reduced-motion`) vê tudo parado no estado final:
o vídeo do topo com controles, a barra já encolhida, a parede já cheia, a prova com rolagem
lateral nativa. Sem WebGL, ou com economia de dados ligada, a página não carrega o 3D e mostra
o vídeo e as imagens comuns.

Quem move o quê (para não haver dois motores no mesmo efeito):

| Motor | Efeitos |
|---|---|
| scroll-craft (`js/scrollcraft.js`, não se edita) | seções presas e troca de blocos, prova de lado, revelação do preço, entrada da lista, botão magnético do fim, cor de fundo entre seções |
| GSAP com ScrollTrigger (`js/app/`) | entrada do topo, barra "Agora", riscos, círculo do preço, cartões dos passos, dias da parede, recuo do fim, profundidade do topo |
| Three.js (`js/app/cena-*.js`, carregado só quando há 3D) | partículas e campo de telas do topo, parede do mês, grade do fim; um único canvas que muda de seção |

```
site/
  index.html          a página
  config.js           preço, checkout, vendedor, contato: é o único arquivo que você edita
  css/scrollcraft.css estilos do motor scroll-craft (não edite)
  css/site.css        o visual da página
  js/scrollcraft.js   motor scroll-craft (não edite)
  js/app/             JavaScript compilado a partir de ../site-src (não edite à mão)
  img/icon.svg        ícone da marca
  media/              vídeos e imagens, todos feitos pela própria SuperVideo
  fontes/             roteiro, referências, versões anteriores e a origem da mídia (não precisa ir para a hospedagem)
```

## Mexer no código

O JavaScript da página fica em `../site-src/src/` (`app.js`: movimento, pedido do topo, conta;
`cena.js`: as três cenas 3D). Depois de editar:

```
cd site-src
npm install
npm run build
```

O build apaga `site/js/app/`, refaz o sprite de ícones dentro do `index.html` (Phosphor Icons,
licença MIT, entre os marcadores `sprite:inicio` e `sprite:fim`) e compila com esbuild. O
GSAP 3.15 e o Three.js r186 vão dentro do arquivo compilado; nada vem de CDN.

Para conferir as cenas 3D, abra a página com `?depurar` no endereço: o console ganha
`window.__sv` com as cenas, o GSAP e o ScrollTrigger.

## 1. Preencha os dados da loja

Abra `config.js` e preencha os campos. Enquanto um campo obrigatório estiver vazio, a página
mostra um aviso amarelo `[PREENCHER: ...]` no lugar dele, e o console do navegador lista o
que falta. Campos opcionais vazios (preço antigo, parcelamento, plataforma de pagamento)
simplesmente não aparecem.

O botão de compra leva para `checkoutUrl`. Sem esse link, ele só rola até a seção de preço.

O texto padrão do botão é "Quero fazer meus vídeos". Para trocar, preencha o campo `botao`; um
texto longo quebra em duas linhas nos botões grandes. O botão da barra do topo tem campo próprio,
`botaoBarra` (até 24 caracteres): vazio, ele repete o `botao` quando cabe e, senão, fica o padrão.

Com o `preco` preenchido só com o valor (`R$ 297`, `R$ 1.997,00`), a seção "A conta" mostra quanto
sai cada vídeo no primeiro ano (preço dividido pelos vídeos por ano que a pessoa escolhe). Se o
campo tiver outro texto junto, essa linha não aparece, para não mostrar uma conta errada. Isso só vale se o pagamento for
único, como diz o cartão de preço ("Pagamento único"); se for assinatura, ajuste os dois.

Revise também o `supervideo/LICENSE.md` (campos `[SELLER ...]`): a página diz que a licença
permite uso comercial dos vídeos e proíbe revender a skill, que é o que o modelo atual diz.

## 2. Veja no seu computador

Abrir o `index.html` direto do disco funciona em parte; para os vídeos e os sons, sirva a pasta:

```
python -m http.server 8765 --directory site
```

e abra `http://localhost:8765`. O servidor do Python não atende pedidos de trecho de arquivo,
então os vídeos tocam, mas não dá para pular para o meio deles; na hospedagem isso funciona.

## 3. Publique

Publique só o conteúdo de `site/` (a pasta `fontes/` é opcional).

**Onde está publicado hoje:** https://filipejefte.github.io/supervideo-site/ (repositório público
`filipejefte/supervideo-site`, GitHub Pages a partir do branch `main`, raiz). A própria pasta `site/`
é o repositório: para atualizar, recompile o JS se mexeu em `site-src/`, depois
`git add -A`, `git commit` e `git push` dentro de `site/`. O Pages publica em um ou dois minutos.

- Ficam fora do repositório público (`site/.gitignore`): a pasta `fontes/` (roteiros, protótipos,
  versão 4) e as mídias que a página não usa (efeitos sonoros, trilhas, quadros, reel). Se a página
  passar a usar uma delas, tire a linha correspondente do `.gitignore`.
- Está no ar como **prévia**: `<meta name="robots" content="noindex">` no `index.html` impede o Google
  de indexar enquanto o `config.js` está vazio. Tire essa linha quando preencher os dados.

- Netlify, Vercel ou Cloudflare Pages: arraste a pasta `site/` ou aponte o diretório de publicação para `site`.
- GitHub Pages: o Pages publica só a raiz ou a pasta `/docs` de um branch, então use um workflow do
  GitHub Actions que publique a pasta `site/`, ou um repositório separado só com o site. Em
  repositório privado, o Pages exige plano pago, e este repositório tem a skill que você vende:
  não o torne público para publicar o site.

Antes de publicar:

- O `og:image` em `index.html` aponta para o endereço do GitHub Pages. Se mudar de domínio, troque
  pelo endereço completo novo, para a prévia aparecer certa no WhatsApp e nas redes.
- A fonte (Archivo, com os eixos de largura e peso) vem do Google Fonts. Se preferir não carregar
  nada de terceiros (LGPD), baixe a família (licença OFL), coloque em `site/fontes-web/` e troque o
  `<link>` do Google por um `@font-face` local.
- Enquanto a Archivo baixa, o texto aparece numa fonte reserva (Arial ou Roboto) ajustada para a
  mesma largura (`@font-face` "Archivo Reserva" no topo de `css/site.css`), então o topo não pula
  quando a fonte chega. Se trocar a fonte, os pesos ou as larguras (`font-stretch`), refaça as medidas.
- O campo do pedido e a legenda da tela reservam a altura do texto mais longo (`data-medida` no
  HTML). O do campo se ajusta sozinho às frases das fichas; o da legenda é a frase que o JS escreve
  quando o vídeo fica pronto (em `site-src/src/app.js`). Se mudar essa frase, mude o `data-medida` junto.

## De onde vem a mídia

Tudo em `media/` foi feito com a SuperVideo, nesta máquina, sem banco de imagens nem música de terceiros.

| Arquivo | Como foi feito |
|---|---|
| `reel.mp4` e `reel.jpg` (o reel de divulgação; fora da página atual) | `render_html.py site/fontes/reel.html --cues reel_cues.json --check-text`, efeitos com `sfx.py cues`, trilha com `music.py --mood upbeat --bpm 120 --duration 15 --seed 3`, mixagem com `audio.py mix --lufs -14 --tp -3`, render final com `--scale 0.5 --audio`, conferido com `qa.py tech`. Os comandos completos estão no topo de `fontes/reel.html` |
| `abertura.mp4` (motion graphics da galeria) | `render_html.py site/fontes/abertura.html --scale 0.667 --cues ...`, mesma trilha e mixagem do reel |
| `galeria/*.mp4` e `*.jpg` | `project.py init <nome> --template <modelo>`, conteúdo em português de `fontes/conteudo/`, `render_html.py ... --preview` |
| `som/*.mp3` | `sfx.py <nome>` e `music.py --mood <clima> --duration 12 --seed 5` |
| `telas/telas-90.jpg` (as telas das cenas 3D) | 90 quadros dos vídeos acima (abertura 14, bonecos 11, dados 12, explicador 16, notícia 14, notícia vertical 14, tipografia 9), tirados com ffmpeg em 108×192 e montados com `python -I site-src/atlas.py <pasta-dos-quadros> site/media/telas/telas-90.jpg` |

Não são usados pela página e podem ficar fora da hospedagem: `reel.mp4` e `reel.jpg` (o reel diz
"Você grava", o que contradiz a promessa "sem aparecer"), `galeria/promo.*` (marca fictícia "Acme
Tarefas"), `galeria/rosto.*` (silhueta cinza no lugar do rosto), `som/`, `quadros/`,
`folha-de-quadros.jpg` e `galeria/sobreposicao.jpg`.

## Pendências

- Confirme se o pagamento é único. O cartão de preço diz "Pagamento único" e a conta divide o
  preço por um ano de vídeos.
- A demonstração do topo é acelerada (cerca de 2 segundos do pedido ao vídeo); a página e o rodapé
  avisam que o tempo real depende do vídeo e do computador.
- As regras de monetização citadas nas perguntas (YouTube: 1.000 inscritos e 10 milhões de
  visualizações de Shorts em 90 dias, ou 4.000 horas em 12 meses; TikTok: vídeos de 1 minuto ou
  mais) mudam com o tempo; sites especializados citam mudanças no YouTube a partir de 2027. Revise antes de publicar e
  a cada poucos meses; as fontes estão em `fontes/roteiro-oferta.md`.
