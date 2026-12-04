# L'AMORE Ateliê — by Manu Barbosa

Site institucional (one-page) de aluguel de vestidos de noiva e ternos.
Vite + HTML/CSS/JS puro · GSAP 3 (ScrollTrigger + SplitText) · Lenis.

## Comandos

```bash
npm install
npm run dev       # desenvolvimento em http://localhost:5173
npm run build     # gera dist/ (subir na Vercel/Netlify)
npm run preview   # serve o build em http://localhost:4173
npm run images    # converte docs/img/* → public/img/ (AVIF + WebP + manifesto)
```

Na Vercel/Netlify defina a variável `SITE_URL` (ex.: `https://www.seudominio.com.br`)
para o canonical e a imagem do Open Graph saírem com o domínio certo.

## Como trocar ou adicionar fotos

1. Coloque o arquivo em `docs/img/` com o nome esperado (tabela abaixo).
2. Rode `npm run images` e depois `npm run build`.

Enquanto uma foto não existe, o site mostra um placeholder champanhe com o nome do arquivo.
Quando chegar o original de `noiva-renda.jpg`, remova a classe `crop-ig`
(em `src/sections/galeria.html`), que recorta a barra
do Instagram e o adesivo dos prints.

| Arquivo | Onde aparece | Status |
|---|---|---|
| `hero-noiva.jpg` | Hero | 🔁 referência (Pexels) |
| `noiva-renda.jpg` | Galeria | ✅ real (print, baixa resolução) |
| `noiva-golden-hour.jpg` | Coleções, Noivas, galeria | ✅ real (print) |
| `acessorio-clutch-pink.jpg` / `acessorio-clutch-lilas.jpg` | Coleções, Acessórios | ✅ real (print) |
| `noiva-veu.jpg`, `noiva-costas-pb.jpg`, `casal.jpg`, `vestido-detalhe-cauda.jpg` | Noivas, Ternos, Manifesto, galeria | 🔁 referência (Pexels) |
| `terno-noivo.jpg`, `terno-padrinho.jpg`, `formatura.jpg` | Coleções, Ternos | 🔁 referência (Pexels) |
| `festa.jpg`, `debutante.jpg` | Coleções | ⚠️ enviadas pelo cliente em 04/12 (antigas em `docs/img/originais/`) |
| `galeria-07.jpg` | Galeria | 🔁 referência (Pexels) |
| `acessorio-noiva-brinco.jpg`, `acessorio-noiva-penteado.jpg` | Acessórios (destaque) | 🔁 referência (Pexels) |
| `noiva-colecao-01.jpg` … `03.jpg` | Noivas → "A coleção" | ✅ real (baixa resolução; 01 trocado em 04/12; a anterior está em `docs/img/originais/noiva-colecao-01-antiga.jpg`) |
| `festa-colecao-01.jpg` … `06.jpg` | Festa (`src/sections/festa.html`) | ⚠️ enviadas pelo cliente (~607×911 px; antigas em `docs/img/originais/festa-antiga/`; 01 trocado em 04/12, a verde está em `docs/img/originais/festa-colecao-01-verde.jpg`) |
| `terno-{preto,bege,azul,cinza}-0N.jpg` | Ternos → "Ternos por cor" (abas) | ⚠️ enviadas pelo cliente (confirmar direito de uso) |
| `acessorio-colecao-01.jpg` … `05.jpg` | Acessórios → "A coleção" | ✅ real (recortadas, textos e relógio removidos; originais em `docs/img/originais/`) |

🔁 = foto de referência provisória do Pexels (ver `docs/img/CREDITOS.md`). **Troque pelas fotos
reais antes de publicar**, principalmente as da galeria "Nossas noivas", que se apresenta como
clientes do ateliê.

## O que falta preencher (busque por `PREENCHER`)

- **Endereço:** `src/sections/visite.html`, `src/sections/footer.html` e o JSON-LD no `index.html`.
- **Mapa:** `src/sections/visite.html`. Troque o `src` do iframe pelo embed do Google Maps.
- **Texto da Manu:** manifesto em `src/sections/manifesto.html`. Os textos de Noivas e Ternos são opcionais.
- **Depoimentos reais:** `src/sections/galeria.html`. Preencha os 3 slots e troque `data-ready="false"` por `"true"`.
- **Domínio:** variável `SITE_URL`, além de `public/robots.txt` e `public/sitemap.xml`.
- **Logo vetorial oficial:** substitui o wordmark recriado em `src/sections/wordmark.html`.

## Estrutura

```
index.html               # head (SEO, OG, JSON-LD) + includes das seções
src/sections/*.html      # uma seção por arquivo (<x-include src="…">)
src/styles/              # tokens, base, componentes, seções, estados de motion
src/animations/          # revealArch, splitLines, drawSVG, parallax, magnetic, tilt…
src/js/                  # preloader, hero, coleções, processo, menu, cursor, marquee…
scripts/images.mjs       # conversão de imagens
vite.config.js           # <x-include>, <x-img> (picture + srcset), {{wa:…}} e preload de fontes
```

As animações são ativadas por atributos: `data-anim="lines|fade-up|arch|curtain|draw|words|write|stagger|cards|pop"`,
`data-parallax="0.12"`, `data-magnetic` e `data-tilt`. Tudo roda dentro de `gsap.matchMedia()`, com
versões para desktop (completa), celular (enxuta: fades curtos em lote, preloader de ~1,6s, sem
parallax, pin, SplitText ou traços) e `prefers-reduced-motion`. Sem JS, o conteúdo fica todo visível.
