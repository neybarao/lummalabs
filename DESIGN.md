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
4. a luz dentro da foto da lâmpada
5. a estrela do manifesto
6. a seção de contato inteira

Fora disso, não usar. Em fundo claro o verde é sempre fundo com texto preto, nunca cor de texto (contraste de 1,5:1 no branco).

## Tipografia
Archivo 600 em títulos, com escala grande e entrelinha curta. Inter em textos e botões. Sem etiquetas em caixa alta acima dos títulos e sem numeração decorativa.

## Fotografia
Em cores naturais, editorial, muita luz do dia, pessoas brasileiras em cena espontânea e sempre um ângulo incomum (de baixo do vidro, do teto, de dentro da maquete). Cenário e roupas contidos (branco, preto, linho, madeira, pedra), tons de pele reais, sem filtro. A interface segue só em preto, branco e verde. Verde da marca só como fonte de luz na cena. Sem texto, sem celular mostrado para a câmera, nada sombrio.

As fotos são geradas com o Codex CLI e ficam em `public/fotos` em webp, em várias larguras (de 480 a 1913). `scripts/fotos.py` gera essas versões a partir dos originais em png, escolhe a compressão de cada uma e cria as miniaturas de `app/fotos-blur.ts`. Enquanto a foto carrega aparece a miniatura desfocada, e a foto entra em foco por cima (`.blur-up`). O rodapé avisa que são ilustrativas e geradas com IA. Nunca apresentar essas pessoas como clientes.

O hero é um carrossel de foto cheia (`heroSlides` em `content.ts`): donos de negócio usando celular ou computador para cuidar do que é seu. Cada cena tem uma versão deitada (1024, 1366 e 1672) e uma em pé para o celular (`-v`, de 480 a 1024). Pessoa e aparelho à direita, lado esquerdo calmo para o título.

## Forma e layout
Fotos com cantos retos, botões em pílula. Conteúdo até 1560px, margem lateral `--pad`, espaço entre seções `--space`. Quebra em 860px.

## Movimento
O conteúdo nasce visível no HTML. GSAP dá profundidade às fotos, conduz a leitura das três perguntas e abre a seção de contato. Tudo desliga com `prefers-reduced-motion`. O carrossel do hero troca a cada 5 segundos, com botão de pausa. Na estrela do manifesto as partículas nascem transparentes no centro e chegam opacas à borda, em um verde só, sem branco. O WebGL dela só carrega perto do manifesto.

## SEO e prévia de links
- `UPDATED` em `content.ts` alimenta o sitemap e o JSON-LD: mude junto com os textos.
- A imagem de compartilhamento é `public/og.jpg`. Não usar a rota `opengraph-image`: no GitHub Pages ela sai sem extensão e com tipo errado.

## LGPD
O Google Analytics (G-3G49BN4MCD) só carrega depois do clique em "Aceitar".
