# Camila Rossi — Landing Page

Landing page editorial · React + Babel (sem build step).

## Estrutura

```
index.html              ← arquivo principal · abra direto no navegador
app.jsx                 ← componentes React de toda a página
tweaks-panel.jsx        ← painel de tweaks (variante de headline, imagens on/off)
image-slot.js           ← web component para drag-and-drop de imagens
```

## Como rodar localmente

Como o projeto usa `<script type="text/babel" src="...">`, **não dá pra abrir o `index.html` direto pelo `file://`** — o navegador bloqueia o fetch dos arquivos vizinhos. Use um servidor local:

### Opção 1 — VS Code: extensão Live Server
1. Instale a extensão **Live Server** (Ritwick Dey)
2. Clique-direito no `index.html` → **Open with Live Server**

### Opção 2 — terminal (qualquer um destes)
```bash
# Python 3
python3 -m http.server 8000

# Node
npx serve .

# PHP
php -S localhost:8000
```
Depois abra `http://localhost:8000`.

## Editando

| O que mudar | Onde |
|---|---|
| Textos, blocos da página, conteúdo | `app.jsx` |
| Cores, fontes, espaçamentos globais | `<style>` no topo do `index.html` (variáveis CSS em `:root`) |
| Variantes do headline (A/B/C) | constante `HEADLINES` no `app.jsx` |
| Benefícios, FAQ, objeções | constantes `BENEFITS`, `FAQS`, `OBJ` no `app.jsx` |
| Variáveis default dos tweaks | bloco `TWEAK_DEFAULTS` no `index.html` |

## Imagens

Os retângulos de imagem (`<image-slot>`) são placeholders interativos:
arraste uma imagem do seu computador em cima de qualquer um deles e ela
fica salva (gera um arquivo `.image-slots.state.json` ao lado do HTML).
Funciona melhor servido por um servidor local.

Para colocar uma imagem fixa via código, substitua o `<image-slot>` por
uma tag `<img>` normal e ajuste o CSS.

## Tipografia

Carregada do Google Fonts no `<head>` do `index.html`:
- **Instrument Serif** — display, itálicos
- **DM Sans** — corpo
- **JetBrains Mono** — números, labels, eyebrow
- **Caveat** — assinatura (atualmente não está em uso visível)

## Notas

- Nada de TypeScript, Tailwind ou bundler. JSX é transpilado no browser pelo Babel standalone.
- O projeto inclui também `camila-rossi-landing.html` — versão self-contained de arquivo único (não editável diretamente; gerado a partir do source).
