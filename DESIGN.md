---
name: Lumma
description: Presença online para pequenos negócios. Preto, branco e uma luz verde.
colors:
  green: "#50F160"
  black: "#0a0a0a"
  white: "#ffffff"
typography:
  display: { fontFamily: "Archivo", fontWeight: 600, letterSpacing: "-0.035em a -0.055em" }
  body: { fontFamily: "Inter", fontSize: "17px", lineHeight: 1.6 }
---

# Design System: Lumma (dez/2026)

Fonte da verdade: `app/globals.css` (tokens e estilos) e `app/content.ts` (textos).

## Cor
Só preto, branco e o verde `#50F160`. Tons intermediários são preto ou branco com transparência.

O verde aparece onde algo está aceso ou pede ação:
1. a palavra "escolhido" no título do hero
2. o botão principal do hero e do menu do celular
3. a etiqueta "Comece por aqui" no Diagnóstico
4. a luz dentro de duas fotos (hero e lâmpada)
5. a estrela do manifesto
6. a seção de contato inteira

Fora disso, não usar. Em fundo claro o verde é sempre fundo com texto preto, nunca cor de texto (contraste de 1,5:1 no branco).

## Tipografia
Archivo 600 em títulos, com escala grande e entrelinha curta. Inter em textos e botões. Sem etiquetas em caixa alta acima dos títulos e sem numeração decorativa.

## Fotografia
Em cores naturais, editorial, muita luz do dia, pessoas brasileiras em cena espontânea e sempre um ângulo incomum (de baixo do vidro, do teto, de dentro da maquete). Cenário e roupas contidos (branco, preto, linho, madeira, pedra), tons de pele reais, sem filtro. A interface segue só em preto, branco e verde. Verde da marca só como fonte de luz na cena. Sem texto, sem celular mostrado para a câmera, nada sombrio.

As fotos são geradas com o Codex CLI e ficam em `public/fotos` em 2 ou 3 larguras (640, 1024, 1536 ou 1913). O rodapé avisa que são ilustrativas e geradas com IA. Nunca apresentar essas pessoas como clientes.

## Forma e layout
Fotos com cantos retos, botões em pílula. Conteúdo até 1560px, margem lateral `--pad`, espaço entre seções `--space`. Quebra em 860px.

## Movimento
O conteúdo nasce visível no HTML. GSAP dá profundidade às fotos, conduz a leitura das três perguntas e abre a seção de contato. Tudo desliga com `prefers-reduced-motion`. A estrela do manifesto é feita de partículas que correm dentro do contorno do símbolo (`app/lib/star-flow.ts`), sempre em pé e sem encostar no texto; o WebGL só carrega perto da seção.

## SEO e prévia de links
- `UPDATED` em `content.ts` alimenta o sitemap e o JSON-LD: mude junto com os textos.
- A imagem de compartilhamento é `public/og.jpg`. Não usar a rota `opengraph-image`: no GitHub Pages ela sai sem extensão e com tipo errado.

## LGPD
O Google Analytics (G-3G49BN4MCD) só carrega depois do clique em "Aceitar".
