# ⚡ Hospedagem Rápida - Guia de 5 Minutos

## 🚀 Opção 1: Vercel (MAIS FÁCIL) ⭐

### Método Visual (Sem Linha de Comando)

1. **Crie conta grátis:** https://vercel.com/signup
2. **Conecte seu GitHub** (ou faça upload manual)
3. **Importe o projeto:**
   - Clique em "Add New" → "Project"
   - Selecione seu repositório ou faça upload da pasta
4. **Configure:**
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. **Deploy!** 🎉

**Pronto!** Sua URL será algo como: `https://seu-app.vercel.app`

### Método Linha de Comando (5 Passos)

```bash
# 1. Instalar Vercel CLI
npm install -g vercel

# 2. Login (abrirá o navegador)
vercel login

# 3. Deploy (na pasta do projeto)
vercel

# 4. Siga as perguntas:
# - Set up and deploy? Y
# - Which scope? Seu usuário
# - Link to existing project? N
# - What's your project name? habitos-app
# - In which directory is your code? ./
# - Want to override settings? N

# 5. Deploy para produção
vercel --prod
```

**URLs geradas:**
- Preview: `https://habitos-app-xxx.vercel.app`
- Produção: `https://habitos-app.vercel.app`

---

## 🌐 Opção 2: Netlify

### Método Visual (Drag & Drop)

1. **Crie conta:** https://app.netlify.com/signup
2. **Build local:**
   ```bash
   npm run build
   ```
3. **Arraste a pasta `dist`** para o Netlify Drop
4. **Pronto!** URL gerada: `https://random-name.netlify.app`

### Método CLI

```bash
# 1. Instalar
npm install -g netlify-cli

# 2. Login
netlify login

# 3. Build
npm run build

# 4. Deploy
netlify deploy --prod --dir=dist
```

---

## 📦 Opção 3: GitHub Pages (Grátis)

### Passo a Passo

1. **Crie repositório no GitHub**

2. **Configure o vite.config.ts:**
```typescript
export default defineConfig({
  base: '/nome-do-repositorio/',
  // ... resto da config
})
```

3. **Instale gh-pages:**
```bash
npm install -D gh-pages
```

4. **Adicione no package.json:**
```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

5. **Deploy:**
```bash
npm run deploy
```

6. **Configure no GitHub:**
   - Settings → Pages
   - Source: `gh-pages` branch
   - Save

**URL:** `https://seu-usuario.github.io/nome-repo/`

---

## 🔥 Opção 4: Firebase Hosting

```bash
# 1. Instalar Firebase CLI
npm install -g firebase-tools

# 2. Login
firebase login

# 3. Inicializar
firebase init hosting
# - Use existing project ou crie novo
# - Public directory: dist
# - Single-page app: Yes
# - GitHub actions: No

# 4. Build
npm run build

# 5. Deploy
firebase deploy
```

**URL:** `https://seu-projeto.web.app`

---

## 🎯 Qual Escolher?

| Plataforma | Velocidade | Facilidade | Custom Domain | CI/CD |
|------------|-----------|-----------|---------------|-------|
| **Vercel** ⭐ | ⚡⚡⚡ | ⭐⭐⭐ | ✅ Grátis | ✅ Auto |
| **Netlify** | ⚡⚡ | ⭐⭐⭐ | ✅ Grátis | ✅ Auto |
| **GitHub Pages** | ⚡ | ⭐⭐ | ✅ Pago | ⚠️ Manual |
| **Firebase** | ⚡⚡ | ⭐ | ✅ Grátis | ⚠️ Manual |

**Recomendação:** Use **Vercel** para máxima simplicidade!

---

## 🔗 Testando o PWA Após Deploy

1. Acesse a URL do seu app
2. Abra o DevTools (F12)
3. Vá em **Application** → **Manifest**
4. Verifique se o manifest aparece
5. Em **Service Workers** verifique se está ativo
6. Teste a instalação no celular!

---

## 📱 Próximo Passo: Play Store

Depois de hospedar, siga o guia: **`PUBLICAR-PLAY-STORE.md`**

**Resumo:**
1. ✅ App hospedado (URL pública)
2. ➡️ https://www.pwabuilder.com/
3. ➡️ Gerar .aab
4. ➡️ Upload no Play Console
5. ✅ App publicado!

---

## 🆘 Troubleshooting

### Build falha
```bash
# Limpe node_modules e reinstale
rm -rf node_modules package-lock.json
npm install
npm run build
```

### PWA não funciona
- Certifique-se que está usando HTTPS (todas as plataformas acima usam)
- Verifique se `manifest.json` está na pasta `public`
- Confirme que `service-worker.js` está acessível

### Domínio personalizado
Todas as plataformas oferecem domínio grátis:
- **Vercel:** Settings → Domains → Add
- **Netlify:** Site settings → Domain management
- **Firebase:** Hosting → Add custom domain

---

## ⚡ Comandos Rápidos

```bash
# Instalar dependências
npm install

# Rodar local
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview

# Deploy Vercel
vercel --prod

# Deploy Netlify
netlify deploy --prod
```

---

**Escolha sua plataforma e em 5 minutos seu app estará online! 🚀**
