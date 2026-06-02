# 🌾 Convite de Aniversário — Stardew Valley

Site interativo de convite de aniversário com tema inspirado em Stardew Valley.

🎉 **Evento:** Aniversário da Emilly
📅 **Data:** 23 / 06 / 2026 — 19h
📍 **Local:** Casa da Emilly

---

## ✨ Funcionalidades

- **3 seções imersivas**
  - **Hero** — fundo azul estrelado, logo flutuante, junimos dormindo e nuvens passando
  - **Convite** — painel estilo menu RPG com data, horário e local sobre fundo de fazenda
  - **Personagens** — grid de 12 personagens + opção festa junina sobre cenário noturno
- 🎵 **Trilha sonora** com botão de play/pause estilizado
- 🐔 **Favicon** personalizado
- 🌥️ Animações suaves (nuvens, junimos flutuando, estrelas piscando, parallax)
- 📱 Layout responsivo — densidade de elementos adaptada para mobile
- 🖱️ Smooth scroll com Lenis e cursor decorativo
- 🎮 Estética pixel-art com tipografia *Press Start 2P* / *VT323* / *Caveat*

---

## 🧩 Stack

| Categoria | Tecnologias |
|-----------|-------------|
| Core      | React 18, Vite 5, JavaScript (ES2022+ / JSX) |
| Styling   | TailwindCSS 3, paleta `stardew.*` custom, ~16 keyframes |
| Animation | Framer Motion 11, Lenis (smooth scroll) |
| Fontes    | Press Start 2P · VT323 · Quicksand · Caveat |
| Ícones    | React Icons |

---

## 📁 Estrutura

```
stardewvally/
├── public/
│   └── chicken.png              # favicon
├── src/
│   ├── assets/
│   │   ├── *.png / *.webp       # sprites e fundos do tema
│   │   ├── music/               # trilha sonora
│   │   ├── assets.js            # manifest (import.meta.glob)
│   │   ├── Asset.jsx            # wrapper <img> com fallback
│   │   └── Pixel.jsx            # atalho que consome assets.js
│   ├── components/
│   │   ├── Hero.jsx             # seção 1 — logo + título
│   │   ├── EventInfo.jsx        # seção 2 — convite
│   │   └── Characters.jsx       # seção 3 — escolha de personagem
│   ├── App.jsx                  # smooth scroll + nav + music player
│   ├── main.jsx
│   └── index.css                # base + Tailwind + pixel UI
├── tailwind.config.js           # paleta + keyframes custom
├── vite.config.js
└── package.json
```

---

## 🚀 Como rodar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera /dist
npm run preview  # serve o build local
```

---

## 🎨 Customização

### Adicionar novo sprite

1. Coloque o `.png` (de preferência com fundo transparente) em `src/assets/`
2. Abra `src/assets/assets.js`
3. Adicione no objeto `ASSETS`:
   ```js
   meu_item: url('Meu_Item.png'),
   ```
4. Use no JSX:
   ```jsx
   <Pixel id="meu_item" size={48} />
   ```

### Trocar a trilha sonora

Substitua o arquivo em `src/assets/music/` por outro `.mp3`/`.ogg`/`.wav`. O sistema usa `import.meta.glob` e detecta o primeiro arquivo automaticamente.

### Trocar o favicon

Substitua `public/chicken.png` por outra imagem do mesmo nome (ou edite `index.html` para apontar para outro arquivo).

---

## 📜 Créditos

- Tema visual inspirado em **Stardew Valley** (ConcernedApe)
- Trilha sonora original do jogo, usada apenas para fins não comerciais (convite pessoal)
- Sprites e ilustrações utilizados pertencem aos seus respectivos donos

Projeto pessoal, sem fins lucrativos. 💚
