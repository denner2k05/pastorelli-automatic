# Breno Bike Shop — site + catálogo online

Next.js 16 (App Router) + TypeScript + GSAP (ScrollTrigger, SplitText, Flip, DrawSVG, Observer) + Lenis.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Produtos, preços, cores, specs | `src/data/products.ts` |
| WhatsApp, endereço, horário, Instagram | `src/data/site.ts` |
| Slides do hero | `SLIDES` em `src/components/sections/Hero.tsx` |
| Cores e fontes (design system) | `src/styles/base.css` (`:root`) |

> Preços e horário de funcionamento são **ilustrativos** — troque pelos reais.

## Seções e animações

1. **Hero** (layout da referência) — bikes trocam "pedalando": saem acelerando com rastro de velocidade, a nova chega e "freia" (ease customizada), palavra‑fantasma letra a letra, swipe no celular, parallax no mouse, autoplay com barra de progresso.
2. **Fitas cruzadas** — marquee que acelera e inverte com a velocidade da rolagem.
3. **Manifesto** — texto acende palavra a palavra; transmissão (coroa 42 × corrente × catraca 16) gira na relação certa com a rolagem.
4. **Ride mode** — painel presa na tela: velocímetro, bateria por segmentos, hodômetro e estrada correndo na velocidade (integral), tudo guiado pelo scroll.
5. **Raio‑X** — scanner transforma a foto da Veloster em blueprint e revela cada componente.
6. **Linha** — categorias em trilho horizontal com skew por velocidade; clicar filtra o catálogo.
7. **Catálogo** — filtros com GSAP Flip, busca, ordenação, cores, tilt 3D, "voo" até o carrinho, modal com a imagem saindo do card.
8. **Carrinho** — persistido no navegador; finaliza montando a mensagem do pedido no WhatsApp.
9. **Jornada**, **Oficina** (bento com luz que segue o mouse), **Comunidade** (anel 3D de fotos), **FAQ**, **CTA** e rodapé.

Todas as cenas têm versão para celular (mesmas animações, layout reorganizado) e respeitam `prefers-reduced-motion`.

## Imagens

- `public/images/ig/` e `public/brand/` — fotos e logo do Instagram @brenobike.
- `public/images/bikes/` — fotos de produto (recortadas para fundo transparente) obtidas em lojas online, para os modelos que a loja vende. Ideal substituir por fotos próprias.
- `public/images/photos/` — fotos do Unsplash (licença Unsplash).
