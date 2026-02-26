# 📱 Como Publicar no Google Play Store

## Opção 1: TWA (Trusted Web Activity) - RECOMENDADO ⭐

A maneira mais fácil é usar o **PWABuilder** que gera automaticamente um app Android APK/AAB.

### Passo a Passo com PWABuilder

#### 1. Hospede seu PWA
Primeiro, você precisa colocar seu app online. Opções gratuitas:
- **Vercel** (recomendado): https://vercel.com
- **Netlify**: https://netlify.com
- **GitHub Pages**: https://pages.github.com
- **Firebase Hosting**: https://firebase.google.com/docs/hosting

**Para hospedar na Vercel:**
```bash
# 1. Instale a CLI da Vercel
npm install -g vercel

# 2. Na pasta do projeto, execute:
vercel

# 3. Siga as instruções e pegue a URL gerada
# Exemplo: https://seu-app.vercel.app
```

#### 2. Use o PWABuilder

1. Acesse: https://www.pwabuilder.com/
2. Cole a URL do seu app hospedado
3. Clique em "Start" e aguarde a análise
4. Clique em **"Package for Stores"**
5. Escolha **"Android"**
6. Configure:
   - **Package ID**: `com.seudominio.habittracker` (único no Play Store)
   - **App name**: `Construtor de Hábitos`
   - **Launcher name**: `Hábitos`
   - **Version**: `1.0.0`
   - **Version code**: `1`
   - **Host**: Sua URL (ex: `seu-app.vercel.app`)
   - **Start URL**: `/`
7. Clique em **"Generate"**
8. Baixe o arquivo `.aab` (Android App Bundle)

#### 3. Crie uma Conta de Desenvolvedor

1. Acesse: https://play.google.com/console
2. Pague a taxa única de **$25 USD**
3. Preencha os dados da sua conta

#### 4. Crie o App no Play Console

1. No Play Console, clique em **"Criar app"**
2. Preencha:
   - **Nome**: Construtor de Hábitos
   - **Idioma padrão**: Português (Brasil)
   - **Tipo**: Aplicativo
   - **Gratuito/Pago**: Gratuito
3. Aceite os termos

#### 5. Configure o App

**Informações Principais:**
- Categoria: Estilo de vida / Produtividade
- Tags: hábitos, produtividade, metas, rastreamento
- Email de contato: seu-email@exemplo.com

**Gráficos Necessários:**
Você precisa criar as seguintes imagens:

1. **Ícone do app** (512x512 PNG)
2. **Feature Graphic** (1024x500 PNG)
3. **Screenshots** (mínimo 2):
   - Celular: 16:9 ou 9:16 (ex: 1080x1920)
   - Tablet (opcional): 1920x1200

**Descrição Sugerida:**

```
📊 Construtor de Hábitos - Transforme sua Rotina

Desenvolva hábitos consistentes e alcance suas metas com nosso rastreador profissional de hábitos!

✨ RECURSOS:

• 📅 Rastreamento Diário e Semanal
Acompanhe seus hábitos com frequências personalizáveis

• 🔥 Sistema de Sequências (Streaks)
Veja quantos dias seguidos você mantém seus hábitos

• 🎯 Metas Mensais Personalizáveis
Defina e alcance objetivos específicos

• 📈 Gráficos e Estatísticas
Visualize seu progresso ao longo do tempo

• 🎨 12 Categorias Profissionais
Saúde, Fitness, Aprendizado, Produtividade e mais

• 💯 Sistema de Pontuação
Ganhe 10 pontos por cada hábito completado

• 📱 Funciona Offline
Seus dados são salvos localmente

• 🎨 Design Minimalista
Interface limpa e profissional em tons de cinza

🚀 COMECE AGORA:
1. Crie seus hábitos
2. Marque como completos diariamente
3. Acompanhe seu progresso
4. Alcance suas metas!

💪 Seja a melhor versão de si mesmo, um hábito por vez!
```

#### 6. Faça Upload do AAB

1. Vá em **"Versões" → "Produção"**
2. Clique em **"Criar nova versão"**
3. Faça upload do arquivo `.aab` baixado do PWABuilder
4. Preencha as notas de versão:
   ```
   Versão 1.0.0
   - Lançamento inicial
   - Rastreamento de hábitos diários e semanais
   - Sistema de streaks e pontuação
   - Gráficos de progresso
   - 12 categorias profissionais
   ```
5. Clique em **"Revisar versão"** e depois **"Publicar"**

#### 7. Preencha o Questionário de Conteúdo

Responda às perguntas sobre privacidade e conteúdo do app:
- **Coleta dados do usuário?** Não (tudo é local)
- **Contém anúncios?** Não
- **Tem compras no app?** Não
- **Classificação etária:** Livre

#### 8. Aguarde a Revisão

- O processo leva de **algumas horas até 7 dias**
- Você receberá um email quando for aprovado
- Seu app estará disponível na Play Store!

---

## Opção 2: Bubblewrap (Linha de Comando)

Se você prefere usar a linha de comando:

```bash
# 1. Instale o Bubblewrap
npm install -g @bubblewrap/cli

# 2. Inicie o projeto TWA
bubblewrap init --manifest https://seu-app.vercel.app/manifest.json

# 3. Construa o APK/AAB
bubblewrap build

# 4. O arquivo será gerado em ./app-release-signed.aab
```

---

## Opção 3: Capacitor (App Nativo Completo)

Para ter mais controle e recursos nativos:

```bash
# 1. Instale o Capacitor
npm install @capacitor/core @capacitor/cli
npm install @capacitor/android

# 2. Inicialize o Capacitor
npx cap init

# 3. Adicione a plataforma Android
npx cap add android

# 4. Compile o projeto web
npm run build

# 5. Sincronize com o Android
npx cap sync

# 6. Abra no Android Studio
npx cap open android

# 7. No Android Studio:
# - Build → Generate Signed Bundle/APK
# - Escolha Android App Bundle (.aab)
# - Crie uma keystore ou use existente
# - Gere o arquivo .aab
```

---

## 📋 Checklist Final

Antes de publicar, verifique:

- [ ] App funciona 100% offline
- [ ] Ícones e splash screens configurados
- [ ] Manifest.json correto com todos os campos
- [ ] Service Worker ativo e funcionando
- [ ] Testado em diferentes tamanhos de tela
- [ ] Screenshots tirados
- [ ] Feature graphic criado
- [ ] Descrição escrita
- [ ] Política de privacidade (se necessário)
- [ ] Email de contato configurado

---

## 🎨 Recursos para Criar Gráficos

### Ícone do App (512x512)
Use: https://www.figma.com ou https://www.canva.com

Sugestão: Ícone minimalista com:
- Fundo cinza escuro (#111827)
- Símbolo branco representando crescimento/check
- Bordas arredondadas

### Feature Graphic (1024x500)
Crie um banner com:
- Logo do app
- Título: "Construtor de Hábitos"
- Subtítulo: "Desenvolva hábitos consistentes"
- Gradiente cinza profissional

### Screenshots
Tire prints da tela do celular mostrando:
1. Tela inicial com hábitos
2. Calendário mensal
3. Gráficos de evolução
4. Modal de adicionar hábito

---

## 💡 Dicas Importantes

1. **Nome do Pacote**: Use algo único como `com.seunome.habittracker`
2. **Versão**: Sempre incremente ao fazer updates
3. **Assinatura**: Guarde bem sua keystore! Sem ela não consegue atualizar o app
4. **Testes**: Teste bastante antes de publicar
5. **Updates**: Você pode publicar quantas atualizações quiser

---

## 🆘 Problemas Comuns

**"PWA não é válido"**
- Verifique se o manifest.json está acessível
- Confirme que o service worker está registrado
- Use HTTPS (necessário para PWA)

**"Assinatura inválida"**
- Use a mesma keystore sempre
- Guarde senha da keystore

**"App rejeitado"**
- Leia o motivo no email
- Corrija e reenvie
- Adicione política de privacidade se solicitado

---

## 📚 Recursos Úteis

- PWABuilder: https://www.pwabuilder.com/
- Play Console: https://play.google.com/console
- Documentação TWA: https://developer.chrome.com/docs/android/trusted-web-activity/
- Bubblewrap: https://github.com/GoogleChromeLabs/bubblewrap

---

**Boa sorte com a publicação! 🚀**
