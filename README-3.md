# CALIS — App PWA de Calistenia 💪

App completo de calistenia que funciona **100% offline** após a primeira abertura.

## 📁 Ficheiros

```
calis-pwa/
├── index.html        ← App completa
├── sw.js             ← Service Worker (cache offline)
├── manifest.json     ← Manifesto PWA (instalação)
├── icon-192.png      ← Ícone pequeno
├── icon-512.png      ← Ícone grande
└── icon-maskable.png ← Ícone Android adaptativo
```

## 🚀 Como Instalar

### Opção 1 — GitHub Pages (RECOMENDADO — gratuito)
1. Cria conta em github.com
2. Novo repositório → faz upload dos 6 ficheiros
3. Settings → Pages → Branch: main → Save
4. Acede a `https://teu-user.github.io/calis/`
5. Chrome/Android: botão **"⬇ Instalar"** aparece automaticamente!

### Opção 2 — Netlify Drop (mais rápido)
1. Vai a netlify.com/drop
2. Arrasta a pasta `calis-pwa` inteira
3. Fica online em 30 segundos com HTTPS

### Opção 3 — Servidor local (para testar)
```bash
# Python 3
python3 -m http.server 8080
# Abre: http://localhost:8080
```
⚠️ PWA só instala com HTTPS ou localhost.

## 📱 Instalar no telemóvel

**Android (Chrome):**
Menu ⋮ → "Adicionar ao ecrã inicial" OU botão ⬇ na app

**iOS (Safari — OBRIGATÓRIO usar Safari):**
Botão Partilhar → "Adicionar ao ecrã de início"

**Desktop (Chrome/Edge):**
Ícone ⊕ na barra de endereço

## ✨ Funcionalidades

- 📅 5 dias de treino + Sábado mobilidade
- 🏆 8 skills de calistenia com progressão (L-sit → One Arm Pull-up)
- ⏱ Cronómetro com ring animado e alertas
- 🔥 Aquecimento + mobilidade
- ✏️ Editar exercícios, séries, reps, descanso e notas
- 💾 Dados guardados no dispositivo (localStorage)
- 📴 100% offline após primeira visita
