# Site — L'AMORE Ateliê by Manu Barbosa

Você vai construir o site institucional de um ateliê de **aluguel de vestidos de noiva e ternos** para casamentos e formaturas. O site precisa ter cara de **maison de alta-costura**: sofisticado, romântico, com motion graphics suaves, cinematográficos e profissionais. Nada de animação brusca, quicando ou "de template".

**Arquivos de apoio (pasta `docs/`):**
- `docs/img/`: fotos da loja já renomeadas. Na fase 1, **copie-as para `public/img/`** (converta para WebP/AVIF lá).
- `docs/referencias/`: imagens de referência estética. **Abra e analise cada uma** antes de começar: arara da boutique, detalhes de tule e bordado, layout editorial com arcos e o perfil do Instagram da loja. Elas não vão para o site; servem só de referência.
- `docs/img/logo.png` tem só 150px. Use-a como referência e **recrie o wordmark em SVG/HTML** ("ateliê" em Pinyon Script + "L'AMORE" em Bodoni com gradiente dourado + "BY MANU BARBOSA" em Jost espaçado) para ficar nítido em qualquer tamanho. Quando chegar a logo vetorial oficial, ela substitui a recriação.

Leia este documento inteiro antes de começar. Trabalhe em fases (veja o final) e rode o projeto para conferir cada fase antes de seguir.

---

## 1. Sobre a loja

- **Nome:** L'AMORE Ateliê — by Manu Barbosa
- **O que faz:** aluguel (locação) de trajes
- **Foco principal:** **Noivas** (grifes internacionais) e **Ternos** (noivos, padrinhos e formandos), para **casamentos e formaturas**
- **Também oferece:** vestidos de festa (estilistas renomados), debutantes e acessórios (clutches, brincos, anéis)
- **WhatsApp:** +55 19 99699-3993 → `https://wa.me/5519996993993`
- **Instagram:** @lamorebymanubarbosa → `https://instagram.com/lamorebymanubarbosa`
- **Horário de funcionamento:**
  - Segunda a sexta: 9h00 às 11h30 e 13h00 às 18h00
  - Sábados: 9h00 às 13h00
- **Endereço:** `[PREENCHER]`. Deixe um placeholder bem visível e um mapa (iframe do Google Maps) fácil de trocar.

Mensagem pré-preenchida do WhatsApp para todos os CTAs (use `encodeURIComponent`):
> "Olá, Manu! Vim pelo site e gostaria de agendar uma prova no L'amore Ateliê ✨"

Varie a mensagem conforme a seção: "...uma prova de vestido de noiva", "...uma prova de terno", "...ver os acessórios".

---

## 2. Identidade visual (seguir a logo)

A logo é a referência principal: **fundo bordô profundo com uma textura sutil de risca diagonal, lettering dourado com gradiente metálico, "ateliê" em caligrafia script e "BY MANU BARBOSA" em caixa alta com letras bem espaçadas.**

### Paleta (CSS custom properties)
```css
--bordo-900: #2E0710;   /* fundos mais profundos, footer */
--bordo-800: #4A0B18;   /* fundo principal das seções escuras */
--bordo-700: #6B1223;   /* cor da logo */
--bordo-500: #8E2233;   /* hovers, detalhes */
--ouro-300:  #F1D79A;   /* brilho */
--ouro-400:  #D9B46A;   /* dourado principal */
--ouro-600:  #A97A32;   /* sombra do dourado */
--marfim:    #F8F2E9;   /* fundo das seções claras */
--champanhe: #EBDDC6;   /* blocos, cards */
--areia:     #D8C6AC;   /* linhas, bordas suaves */
--tinta:     #2A1418;   /* texto sobre claro */
```
**Gradiente dourado** (lettering e linhas de destaque, aplicado via `background-clip: text`):
`linear-gradient(100deg, #A97A32 0%, #F1D79A 28%, #D9B46A 50%, #F6E3B4 68%, #A97A32 100%)`

**Textura da logo** para as seções bordô, uma risca diagonal quase invisível:
`repeating-linear-gradient(135deg, rgba(255,255,255,.025) 0 1px, transparent 1px 7px)` sobre `--bordo-800`. Some também um grão sutil (SVG noise com opacidade de ~4%) para dar aspecto de tecido.

**Ritmo de cores:** alterne seções **bordô (escuras, com o dourado)** e **marfim (claras, com bordô e dourado como detalhe)**. As fotos dos vestidos brancos ganham destaque sobre o bordô.

### Tipografia (Google Fonts)
- **Display / títulos:** `Bodoni Moda` (ou `Cormorant Garamond` 500/600). Serifada de alto contraste e elegante, como "L'AMORE". Títulos grandes podem vir em caixa alta com `letter-spacing: .04em`.
- **Script (com moderação, no máximo 1 palavra por seção):** `Pinyon Script`. Use em palavras como "ateliê", "amor", "sim", "para sempre", como na logo.
- **Texto e UI:** `Jost` 300/400/500. Rótulos e menus em caixa alta com `letter-spacing: .28em` e corpo pequeno, como em "BY MANU BARBOSA".
- Escala fluida com `clamp()`. O título do hero deve ter entre 64 e 160px.

### Elementos gráficos
- **Arcos:** todas as fotos principais ficam dentro de molduras em arco (`border-radius: 999px 999px 0 0` ou `clip-path`), com um filete dourado de 1px deslocado alguns pixels, como uma moldura dupla.
- **Ramos botânicos em linha dourada** (SVG com stroke) e **coração em traço fino**, usados como ornamentos e divisores.
- **Divisores:** linha fina dourada com um losango ou coraçãozinho no centro.
- **Sombras de folhagem** projetadas, bem sutis, sobre as seções claras (PNG/SVG desfocado em `mix-blend-mode: multiply`, opacidade de ~8%).
- Muito respiro: espaçamentos generosos, grid de 12 colunas e conteúdo com largura máxima de ~1320px.

---

## 3. Stack

- **Vite** + HTML/CSS/JS puro (site estático, rápido e fácil de hospedar na Vercel ou Netlify). Se preferir, pode usar **Astro**, mas mantenha tudo leve.
- **GSAP 3** + **ScrollTrigger** + **SplitText** (todos gratuitos hoje) para as animações.
- **Lenis** para smooth scroll, integrado ao ticker do GSAP.
- Sem frameworks de UI e sem jQuery.
- Imagens em `/public/img/`, convertidas para **WebP/AVIF** com `srcset`, `loading="lazy"` (exceto o hero) e `width`/`height` definidos.

---

## 4. Imagens

Já estão em `docs/img/`: `logo.png`, `noiva-renda.jpg`, `noiva-golden-hour.jpg`, `acessorio-clutch-pink.jpg` e `acessorio-clutch-lilas.jpg`. Elas vieram de prints do Instagram: estão em resolução baixa e podem ter texto ou adesivos na borda inferior (recorte com `object-position` se precisar). Mais tarde, o usuário vai substituí-las pelos originais mantendo os mesmos nomes. As demais da tabela ainda serão enviadas. Enquanto não houver arquivo, use um placeholder elegante (gradiente champanhe → areia com o nome da imagem em Jost pequeno), para que nada quebre.

| Arquivo | Conteúdo | Onde usar |
|---|---|---|
| `logo.png` / `logo.svg` | Logo oficial (bordô + dourado) | Preloader, header, footer |
| `noiva-renda.jpg` | Noiva ruiva sentada, vestido de renda com alças de pérola e buquê seco | Hero |
| `noiva-golden-hour.jpg` | Mesma noiva, vestido de cetim drapeado, luz de pôr do sol | Seção Noivas |
| `noiva-veu.jpg` | Noiva sorrindo de véu, com costas bordadas de pérolas | Seção Noivas / galeria |
| `noiva-costas-pb.jpg` | Noiva de costas em P&B, com véu longo | Galeria |
| `casal.jpg` | Noiva com noivo de terno azul | Seção Ternos |
| `terno-*.jpg` | Ternos (noivo, padrinho, formatura) | Seção Ternos |
| `vestido-detalhe-cauda.jpg` | Close da cauda de cetim branco | Manifesto / textura |
| `acessorio-clutch-pink.jpg` | Clutch pink trançada com brincos de esmeralda | Acessórios |
| `acessorio-clutch-lilas.jpg` | Clutch lilás de cordão com brincos e anel ametista | Acessórios |

Não use imagens de banco de imagens com pessoas, e **não invente depoimentos, nomes de clientes, números ou prêmios**. Onde faltar conteúdo real, deixe um placeholder marcado com `<!-- PREENCHER -->`.

---

## 5. Estrutura do site (one-page, com âncoras)

### 0. Preloader (≈2,2s, só na primeira visita da sessão, via `sessionStorage`)
- Fundo `--bordo-800` com textura de risca.
- "ateliê" em Pinyon Script **se escreve** (SVG stroke-dashoffset ou máscara da esquerda para a direita), seguido de "L'AMORE" subindo letra por letra com o gradiente dourado. O gradiente passa um **brilho/shimmer** uma vez (animando `background-position`).
- "BY MANU BARBOSA" aparece com o `letter-spacing` fechando de `.6em` para `.32em`.
- Saída: o painel bordô se divide ao meio como uma **cortina** (duas metades, `yPercent` -100/100, `expo.inOut`, 1,1s) e revela o hero.

### 1. Header
- Fixo e transparente sobre o hero. Depois de 80px de rolagem, vira um fundo bordô translúcido com `backdrop-filter: blur(12px)` e encolhe a altura.
- Esconde ao rolar para baixo e reaparece ao rolar para cima.
- Esquerda: logo pequena. Centro: `NOIVAS · TERNOS · FESTA · ACESSÓRIOS · O ATELIÊ · CONTATO`. Direita: botão **"Agendar prova"** com borda dourada.
- No hover dos links, um sublinhado dourado cresce do centro.
- **Mobile:** ícone hambúrguer → menu em tela cheia bordô, com os links grandes em Bodoni entrando em stagger e um ramo dourado se desenhando ao fundo.

### 2. Hero (bordô)
- Layout assimétrico. À esquerda, o texto:
  - Rótulo: `ALUGUEL DE NOIVAS & TERNOS`
  - Título: **"Onde o seu *sim* ganha forma"**, com "sim" em Pinyon Script dourado
  - Subtítulo: "Vestidos de noiva de grifes internacionais e ternos sob medida para o seu casamento ou formatura."
  - CTAs: **"Agendar minha prova"** (dourado sólido) e "Ver coleções" (link com seta)
- À direita, um **arco grande** com `noiva-renda.jpg` e moldura dourada dupla.
- **Motion de entrada** (após o preloader):
  1. O arco é revelado de baixo para cima com `clip-path: inset(100% 0 0 0)` → `inset(0)`, enquanto a imagem dentro faz zoom de `scale 1.25 → 1` (1,6s, `expo.out`).
  2. O título entra por linhas (SplitText por linha com máscara, `yPercent 110 → 0`, stagger .12).
  3. A palavra script "sim" é desenhada com stroke ou máscara.
  4. O filete dourado do arco se desenha ao redor (SVG `stroke-dashoffset`).
  5. Um ramo botânico dourado se desenha no canto.
- **No scroll:** parallax na imagem (`yPercent -12`) e o texto sobe e desaparece levemente.
- **Poeira dourada:** algumas partículas (canvas, máx. 40, bem lentas, opacidade baixa) flutuando. Desligar no mobile e com `prefers-reduced-motion`.
- Indicador de rolagem: linha vertical fina com um ponto dourado descendo em loop.

### 3. Marquee (faixa)
- Faixa fina em marfim com texto infinito em Bodoni itálico: `Noivas ✦ Ternos ✦ Casamentos ✦ Formaturas ✦ Debutantes ✦ Festa ✦`
- A velocidade e o sentido reagem ao scroll: acelera ao rolar e inverte ao subir (velocidade do Lenis aplicada a um `timeScale`).

### 4. O Ateliê / Manifesto (marfim)
- Um parágrafo grande, centralizado, em Bodoni:
  > "No L'amore, cada vestido carrega uma história — e espera pela sua. Selecionamos peças de grifes internacionais e estilistas renomados para que o seu grande dia seja vivido com a elegância que ele merece."
  *(Texto provisório; marcar `<!-- PREENCHER: texto da Manu -->`.)*
- **Motion:** as palavras começam com `opacity .15` e vão "acendendo" uma a uma conforme o scroll (ScrollTrigger com `scrub`, SplitText por palavra).
- Ao lado, uma assinatura "Manu Barbosa" em Pinyon Script que se escreve no final, mais um arco pequeno com `vestido-detalhe-cauda.jpg`.

### 5. Coleções (bordô): scroll horizontal fixado
- Título: "Nossas *coleções*".
- A seção fica fixa (`pin`) e os cards correm na horizontal conforme o scroll vertical. Cada card é um arco alto com foto, número (`01`, `02`…), nome e uma linha de descrição:
  1. **Noivas**: grifes internacionais
  2. **Ternos**: noivos, padrinhos e formandos
  3. **Formatura**: ternos e vestidos para a sua colação
  4. **Festa**: estilistas renomados
  5. **Debutantes**
  6. **Acessórios**
- **Motion:** cada card tem um parallax interno (a imagem se move mais devagar que o card) e uma leve rotação/skew conforme a velocidade do scroll (`skewX` máx. 3°, voltando a 0 com `power3.out`). No hover, a imagem dá zoom de 1,06 e um véu bordô sobe com o texto "Ver coleção".
- Barra de progresso dourada fina embaixo.
- **Mobile:** sem pin; vira um carrossel com scroll-snap nativo.

### 6. Noivas (marfim): destaque principal
- Rótulo `PARA ELAS` e título "Vestidos de noiva de *grifes internacionais*".
- Layout editorial com dois arcos de alturas diferentes (`noiva-golden-hour.jpg` grande e `noiva-veu.jpg` menor, sobreposto e deslocado), com parallax em velocidades diferentes.
- Texto curto + 3 diferenciais com ícones em linha dourada: *Grifes internacionais* · *Ajustes no ateliê* · *Atendimento exclusivo com hora marcada*.
- CTA: "Agendar prova de noiva" → WhatsApp.
- **Motion:** revelação com cortina (um bloco champanhe que desliza para fora, revelando a foto), ornamento de coração se desenhando e números de lista entrando em stagger.

### 7. Ternos (bordô): o mesmo peso de Noivas
- Rótulo `PARA ELES` e título "Ternos para o *noivo*, os padrinhos e a formatura".
- Layout espelhado em relação à seção Noivas (foto à esquerda), com `casal.jpg` e fotos de ternos.
- Três mini-cards: **Noivo** · **Padrinhos** · **Formatura**, com hover que vira o card ou levanta com borda dourada.
- CTA: "Agendar prova de terno".
- **Motion:** as linhas do título entram com máscara e os cards sobem em stagger com `rotateX` leve (perspectiva).

### 8. Como funciona o aluguel (marfim)
- Cinco passos ligados por uma **linha dourada que se desenha conforme o scroll** (SVG path com `scrub`). Cada passo acende quando a linha chega até ele:
  1. **Agende**: marque sua prova pelo WhatsApp
  2. **Prove**: experimente com atendimento exclusivo
  3. **Ajuste**: deixamos a peça perfeita para você
  4. **Retire**: pronta para o grande dia
  5. **Devolva**: sem preocupação
- Números grandes em Bodoni com o gradiente dourado.

### 9. Acessórios (bordô)
- Título: "Um belo acessório *faz toda a diferença*".
- Grid assimétrico com `acessorio-clutch-pink.jpg` e `acessorio-clutch-lilas.jpg`.
- **Motion:** tilt 3D sutil seguindo o mouse (máx. 6°, só no desktop), reflexo de luz passando no hover e entrada com scale + fade.

### 10. Galeria / Instagram (marfim)
- Título "Nossas *noivas*" + @lamorebymanubarbosa.
- Grid tipo masonry com 6 a 8 fotos. No hover aparece o ícone do Instagram e um véu bordô.
- **Motion:** as colunas se movem em velocidades diferentes no scroll (parallax por coluna).
- Botão "Seguir no Instagram".
- Depoimentos: **não invente.** Crie o componente (slider em arco com aspas douradas) com 3 slots `<!-- PREENCHER: depoimento real -->` e deixe-o oculto até ser preenchido (atributo `data-ready="false"`).

### 11. Visite o ateliê (bordô)
- Duas colunas: à esquerda, o horário de funcionamento num quadro elegante com moldura dourada fina e o endereço (placeholder); à direita, o mapa com filtro `grayscale(1) sepia(.3)` e moldura em arco.
- Destaque: "Atendimento com hora marcada".

### 12. CTA final (bordô profundo)
- Frase enorme centralizada: "O seu grande dia começa *aqui*".
- Botão grande dourado: "Agendar minha prova" → WhatsApp.
- **Motion:** o texto escala levemente no scroll (`scale .9 → 1`), o ramo dourado se desenha dos dois lados e o botão é **magnético** (segue o cursor alguns pixels).

### 13. Footer (`--bordo-900`)
- Logo, menu, contatos, horário, Instagram e "© 2026 L'amore Ateliê by Manu Barbosa".
- Um "L'AMORE" gigante em contorno dourado (outline) ocupando a largura, revelado de baixo para cima ao chegar ao fim da página.

### Elementos globais
- **Botão flutuante do WhatsApp:** círculo bordô com borda e ícone dourados, no canto inferior direito. Pulso dourado discreto a cada 6s e tooltip "Agende sua prova".
- **Cursor customizado (desktop):** um pequeno círculo dourado com `mix-blend-mode: difference` que segue com atraso (lerp). Sobre fotos, ele cresce e mostra "Ver"; sobre botões, se expande.
- **Transições entre seções:** ao trocar entre fundo bordô e marfim, a cor do `body` faz transição suave via ScrollTrigger, sem cortes secos.

---

## 6. Regras de motion

**Linguagem:** lenta, elegante, como tecido caindo. Pense em desfile de alta-costura, não em app.

- **Easings:** `expo.out` (entradas), `power3.out` (micro-interações), `expo.inOut` (cortinas/transições). **Proibido:** `bounce`, `elastic` e `back` exagerado.
- **Durações:** micro-interações de 0,3 a 0,5s; revelações de 0,9 a 1,4s; hero/preloader de até 1,8s por etapa.
- **Stagger:** de 0,06 a 0,12s.
- Anime **apenas `transform`, `opacity` e `clip-path`** (nunca `top`, `left`, `width` ou `height`). Use `will-change` só durante a animação.
- Revelações com ScrollTrigger: `start: "top 80%"`, `once: true` para entradas e `scrub: 1` para parallax/progressos.
- Crie um módulo `animations/` com funções reutilizáveis: `revealArch()`, `splitLines()`, `drawSVG()`, `parallax()`, `magnetic()`, `tilt()`. Ative-as via atributos `data-anim="arch"`, `data-anim="lines"`, `data-parallax="0.15"` etc.
- Todas as animações dentro de `gsap.matchMedia()`:
  - `(prefers-reduced-motion: reduce)`: sem parallax, sem smooth scroll, sem partículas, sem cursor; só fades curtos de 0,3s.
  - `(max-width: 768px)`: sem pin horizontal, sem tilt, sem cursor, parallax reduzido pela metade.
- O conteúdo precisa estar **visível sem JS** (aplicar os estados iniciais via classe `.js` no `<html>`).
- Chame `ScrollTrigger.refresh()` depois que as fontes (`document.fonts.ready`) e as imagens carregarem.

---

## 7. Qualidade

- **Performance:** Lighthouse ≥ 90 em mobile. Fontes com `font-display: swap` e preload da display; imagens otimizadas; JS dividido em módulos.
- **Acessibilidade:** HTML semântico, `alt` descritivo em todas as fotos, contraste AA (dourado sobre bordô só em textos grandes; texto corrido em marfim), foco visível com anel dourado, menu mobile navegável por teclado e `aria-label` no botão do WhatsApp.
- **SEO:** `<title>L'amore Ateliê by Manu Barbosa | Aluguel de Vestidos de Noiva e Ternos</title>`, meta description, Open Graph com imagem, `lang="pt-BR"`, JSON-LD do tipo `ClothingStore` com horário, telefone e Instagram (endereço como placeholder).
- **Responsivo:** testar em 375, 768, 1280 e 1920px.
- Favicon gerado a partir da logo (monograma "L" dourado sobre bordô).

---

## 8. Fases de trabalho

1. **Setup:** Vite, estrutura de pastas, fontes, tokens de cor/tipografia, reset, Lenis + GSAP integrados e placeholders de imagem.
2. **Layout estático:** todas as seções em HTML/CSS, responsivas, **sem animação**. Rode e confira.
3. **Motion base:** módulos de animação, revelações, SplitText e parallax.
4. **Momentos especiais:** preloader, hero, scroll horizontal das coleções, linha do "Como funciona", cursor, botões magnéticos e footer.
5. **Polimento:** reduced-motion, mobile, performance, acessibilidade, SEO e favicon.
6. Ao final, liste o que ficou com `<!-- PREENCHER -->` para o cliente completar (endereço, texto da Manu, depoimentos, fotos de ternos).

Comece pela fase 1.
