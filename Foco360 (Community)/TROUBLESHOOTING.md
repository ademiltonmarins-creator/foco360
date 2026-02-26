# 🔧 Troubleshooting - Soluções para Problemas Comuns

## 📱 Problemas de Responsividade Mobile

### ❌ Texto cortando/overflow

**SOLUÇÃO APLICADA:**
- Adicionado `truncate` em todos os textos longos
- Usado `min-w-0` nos containers flex
- Tamanhos responsivos: `text-sm sm:text-base`
- `flex-shrink-0` nos ícones

**Como testar:**
```bash
# Teste no navegador:
# 1. Abra DevTools (F12)
# 2. Toggle device toolbar (Ctrl+Shift+M)
# 3. Selecione iPhone SE (menor tela)
# 4. Verifique se textos aparecem completamente
```

### ❌ Botões muito pequenos no mobile

**SOLUÇÃO APLICADA:**
- Padding mobile: `py-2.5 px-3`
- Tamanho mínimo touch-friendly: 44x44px
- Hit area maior que o visual

---

## 🌐 Problemas de Hospedagem

### ❌ "npm run build" falha

**Causas comuns:**
1. Node modules corrompidos
2. Conflito de versões
3. Cache do Vite

**Solução:**
```bash
# Limpar tudo e reinstalar
rm -rf node_modules
rm -rf .vite
rm package-lock.json
npm install
npm run build
```

### ❌ Build funciona mas deploy falha

**Vercel:**
```bash
# Força novo deploy
vercel --force --prod

# Se continuar falhando, configure manualmente:
# vercel.json na raiz do projeto:
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

**Netlify:**
```bash
# Limpar cache
netlify build --clear-cache

# netlify.toml na raiz:
[build]
  command = "npm run build"
  publish = "dist"
```

### ❌ 404 ao acessar rotas

**Causa:** SPA routing não configurado

**Vercel:** Criar `vercel.json`:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

**Netlify:** Criar `public/_redirects`:
```
/* /index.html 200
```

---

## 📦 Problemas com PWA

### ❌ Service Worker não registra

**Diagnóstico:**
```javascript
// Adicione no console do navegador:
navigator.serviceWorker.getRegistrations()
  .then(regs => console.log('SW registrations:', regs));
```

**Soluções:**

1. **Certifique-se que está em HTTPS:**
```bash
# PWA não funciona em HTTP (exceto localhost)
# Use Vercel/Netlify que já fornecem HTTPS
```

2. **Verifique o caminho do SW:**
```javascript
// Em /src/main.tsx, deve ser:
navigator.serviceWorker.register('/service-worker.js')
// NÃO: './service-worker.js' ou 'public/service-worker.js'
```

3. **Limpe o cache:**
```javascript
// Console do navegador:
caches.keys().then(keys => {
  keys.forEach(key => caches.delete(key));
  console.log('Cache limpo!');
});
```

### ❌ Manifest não aparece

**DevTools → Application → Manifest mostra erro**

**Verificações:**

1. **Arquivo existe em `/public/manifest.json`**
2. **Link correto no HTML:**
```html
<link rel="manifest" href="/manifest.json" />
<!-- NÃO: "./manifest.json" ou "public/manifest.json" -->
```

3. **JSON válido:**
```bash
# Valide em: https://www.jsonlint.com/
# Ou use:
cat public/manifest.json | jq .
```

4. **MIME type correto:**
```javascript
// No servidor, manifest deve ser servido como:
Content-Type: application/manifest+json
```

### ❌ Ícones não aparecem

**Problema:** Ícones PNG não foram criados

**Solução:**
```bash
# Você PRECISA criar os PNG!
# O SVG sozinho não é suficiente para Android

# Opção 1: Online
https://cloudconvert.com/svg-to-png

# Opção 2: CLI
npm install -g sharp-cli
sharp -i public/icon.svg -o public/icon-512.png resize 512 512
sharp -i public/icon.svg -o public/icon-192.png resize 192 192

# Opção 3: Imagemagick
convert public/icon.svg -resize 512x512 public/icon-512.png
convert public/icon.svg -resize 192x192 public/icon-192.png
```

### ❌ Banner de instalação não aparece

**Causas:**

1. **Já foi dispensado pelo usuário**
```javascript
// Limpe o localStorage:
localStorage.removeItem('install-prompt-dismissed');
```

2. **App já está instalado**
```javascript
// Verifique:
if (window.matchMedia('(display-mode: standalone)').matches) {
  console.log('App já instalado!');
}
```

3. **Critérios PWA não atendidos**
```bash
# Lighthouse audit:
# Chrome DevTools → Lighthouse → Progressive Web App
# Deve ter todas as verificações verdes
```

---

## 🤖 Problemas com PWABuilder

### ❌ "Invalid PWA" ao escanear URL

**Checklist:**

- [ ] URL está acessível publicamente (não localhost)
- [ ] HTTPS habilitado
- [ ] `/manifest.json` acessível
- [ ] Service Worker registrado
- [ ] Ícones PNG existem (192 e 512)
- [ ] Start URL retorna 200 OK

**Teste manual:**
```bash
# Verifique se os arquivos estão acessíveis:
curl https://seu-app.vercel.app/manifest.json
curl https://seu-app.vercel.app/service-worker.js
curl https://seu-app.vercel.app/icon-192.png
curl https://seu-app.vercel.app/icon-512.png

# Todos devem retornar 200, não 404
```

### ❌ Erro ao gerar APK/AAB

**"Invalid package name":**
```
❌ com.app
❌ habittracker
❌ construtor-habitos

✅ com.seunome.habittracker
✅ com.company.habittracker
✅ br.com.empresa.habitos
```

**"Host inválido":**
```
❌ https://seu-app.vercel.app/
❌ www.seu-app.vercel.app

✅ seu-app.vercel.app
```

### ❌ AAB não instala no celular

**Causa:** AAB é para a Play Store, não para instalação direta

**Solução:**
```bash
# Para testar localmente, gere APK:
# No PWABuilder, escolha "Generate APK" em vez de AAB
# OU use Android Studio para converter AAB → APK
```

---

## 🏪 Problemas na Play Store

### ❌ "App rejeitado - Política de privacidade ausente"

**Quando necessário:**
- Se coleta email, nome, localização
- Se usa analytics (Google Analytics, Firebase)
- Se tem login/cadastro

**Nosso caso:** NÃO é necessário!
- Dados salvos localmente (localStorage)
- Sem analytics
- Sem cadastro

**Se pedirem mesmo assim:**
```markdown
Política de Privacidade - Construtor de Hábitos

Este aplicativo não coleta, armazena ou compartilha nenhuma 
informação pessoal. Todos os dados são armazenados localmente 
no dispositivo do usuário.

Data: [Hoje]
Contato: [seu-email]
```

### ❌ "Content rating missing"

**Solução:**
1. Play Console → Content rating
2. Preencher questionário
3. Categoria: Produtividade
4. Não contém:
   - Violência
   - Nudez
   - Álcool/drogas
   - Linguagem ofensiva
5. Submeter → Receberá rating "Livre"

### ❌ "Screenshots obrigatórios"

**Mínimo necessário:**
- 2 screenshots (celular)
- Tamanho: Entre 320px e 3840px na maior dimensão
- Proporção: 16:9 ou 9:16

**Como tirar:**
```bash
# No celular:
1. Abra o app
2. Power + Volume Down (Android)
3. Transfira para PC
4. (Opcional) Redimensione para 1080x1920

# Ou use emulador:
# Chrome DevTools → Device Toolbar
# Capture screenshot (Ctrl+Shift+P → "Capture screenshot")
```

### ❌ "Keystore perdida - não consigo atualizar"

**PREVENÇÃO (IMPORTANTE!):**
```bash
# Quando gerar pela primeira vez, GUARDE:
1. Arquivo .keystore
2. Senha da keystore
3. Alias da chave
4. Senha da chave

# Backup em local seguro:
- Dropbox/Drive
- Gerenciador de senhas
- Repositório privado Git (CUIDADO!)
```

**Se perdeu:**
- Impossível atualizar o app 😢
- Precisa publicar como novo app
- Perde downloads e reviews anteriores

---

## 💻 Problemas de Desenvolvimento

### ❌ "Module not found" ao importar

```bash
# Reinstale dependências:
npm install

# Se continuar, verifique:
# 1. Import path correto:
✅ import { Habit } from "./components/types"
❌ import { Habit } from "components/types"

# 2. Arquivo existe:
ls -la src/app/components/types.ts
```

### ❌ Tailwind classes não funcionam

```bash
# 1. Verifique postcss.config.mjs existe
# 2. Reinicie dev server:
npm run dev

# 3. Se continuar, limpe cache:
rm -rf node_modules/.vite
npm run dev
```

### ❌ localStorage não persiste

```javascript
// Verifique se está salvando corretamente:
useEffect(() => {
  if (habits.length > 0) { // ✅ Correto
    localStorage.setItem("habits", JSON.stringify(habits));
  }
}, [habits]);

// NÃO:
useEffect(() => {
  localStorage.setItem("habits", JSON.stringify(habits)); // ❌ Salva array vazio
}, []);
```

---

## 🔍 Como Debugar

### Service Worker
```javascript
// Console do navegador:
navigator.serviceWorker.getRegistrations()
  .then(regs => {
    console.log('Registrations:', regs.length);
    regs.forEach(reg => console.log('SW:', reg));
  });
```

### PWA Install Prompt
```javascript
// Veja se o evento é disparado:
window.addEventListener('beforeinstallprompt', (e) => {
  console.log('Install prompt fired!', e);
});
```

### Manifest
```javascript
// Verifique se está carregado:
fetch('/manifest.json')
  .then(r => r.json())
  .then(manifest => console.log('Manifest:', manifest))
  .catch(e => console.error('Manifest error:', e));
```

### Cache
```javascript
// Veja o que está em cache:
caches.keys().then(keys => {
  console.log('Cache keys:', keys);
  keys.forEach(key => {
    caches.open(key).then(cache => {
      cache.keys().then(reqs => {
        console.log(`Cache ${key}:`, reqs.length, 'items');
      });
    });
  });
});
```

---

## 🆘 Ainda com Problemas?

### Checklist Final

1. **Limpar tudo:**
```bash
rm -rf node_modules
rm -rf .vite
rm -rf dist
rm package-lock.json
npm install
npm run build
```

2. **Testar localmente:**
```bash
npm run preview
# Abra em: http://localhost:4173
# Teste PWA funcionalidades
```

3. **Lighthouse Audit:**
```bash
# Chrome DevTools → Lighthouse
# Run audit para PWA
# Deve ter score 100/100
```

4. **PWA Checklist:**
- https://web.dev/pwa-checklist/

5. **Teste Real:**
```bash
# Deploy e teste no celular real:
vercel --prod
# Abra URL no smartphone
# Teste instalação
```

---

## 📞 Recursos de Ajuda

- **PWABuilder Docs:** https://docs.pwabuilder.com/
- **Vercel Docs:** https://vercel.com/docs
- **Play Console Help:** https://support.google.com/googleplay/android-developer
- **Service Worker:** https://web.dev/learn/pwa/service-workers/
- **Manifest Spec:** https://web.dev/add-manifest/

---

**Lembre-se:** 90% dos problemas são resolvidos com:
1. Limpar cache
2. Reinstalar node_modules
3. Verificar caminhos dos arquivos
4. Usar HTTPS

Boa sorte! 🍀
