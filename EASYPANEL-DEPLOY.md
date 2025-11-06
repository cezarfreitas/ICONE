# 🚀 Deploy no Easypanel - Guia Otimizado

## 📋 Pré-requisitos

- ✅ Conta no Easypanel
- ✅ Projeto criado no Easypanel
- ✅ Repositório Git configurado (recomendado)

## 🔧 Configuração no Easypanel

### 1. Criar Novo Projeto

1. Acesse o painel do Easypanel
2. Clique em **"New Project"** ou **"Novo Projeto"**
3. Escolha **"App"** como tipo de serviço

### 2. Configurar Source (Fonte)

**Opção A - Git Repository (Recomendado):**
- Selecione **"Git Repository"**
- Conecte seu repositório (GitHub, GitLab, etc.)
- Branch: `main` ou `master`
- Build Context: `/` (raiz)

**Opção B - Upload Manual:**
- Selecione **"Upload"**
- Faça upload de todos os arquivos (exceto `node_modules` e `.next`)

### 3. Configurar Build

- **Build Type**: `Dockerfile`
- **Dockerfile Path**: `./Dockerfile` (padrão)
- **Build Context**: `/` (raiz)

### 4. Configurar Variáveis de Ambiente

⚠️ **CRÍTICO**: Configure as variáveis ANTES do primeiro deploy!

No painel do Easypanel, vá em **"Environment Variables"** e adicione:

```env
# Build Arguments (necessários para o build)
NEXT_PUBLIC_SPRINTHUB_API_TOKEN=ba11d7d9-e9c2-412d-ab91-06090cdae5c7
NEXT_PUBLIC_SPRINTHUB_INSTANCE=icone
NEXT_PUBLIC_SPRINTHUB_API_URL=https://sprinthub-api-master.sprinthub.app
NEXT_PUBLIC_LOGIN_USERNAME=icone
NEXT_PUBLIC_LOGIN_PASSWORD=admin@2025

# Runtime Variables (opcional)
NODE_ENV=production
PORT=3000
NEXT_TELEMETRY_DISABLED=1
```

💡 **Dica**: No Easypanel, marque as variáveis `NEXT_PUBLIC_*` como "Build Args" se houver a opção.

### 5. Configurar Porta e Health Check

- **Port**: `3000`
- **Health Check Path**: `/` (opcional)
- **Health Check Interval**: `30s` (opcional)

### 6. Configurar Recursos (Opcional)

- **CPU**: Mínimo 0.5 CPU (recomendado 1 CPU)
- **Memory**: Mínimo 512MB (recomendado 1GB)
- **Storage**: 1GB (suficiente)

## 🚀 Deploy

1. Clique em **"Deploy"** ou **"Save & Deploy"**
2. Aguarde o build (2-4 minutos):
   - ⏳ Download de dependências
   - ⏳ Build do Next.js
   - ⏳ Criação da imagem Docker
   - ✅ Deploy completo

3. Acesse a URL fornecida pelo Easypanel

## 📊 Otimizações Aplicadas

### ✅ Dockerfile Otimizado
- **Multi-stage build** para reduzir tamanho da imagem
- **Standalone output** do Next.js (imagem ~50% menor)
- **Usuário não-root** para segurança
- **Alpine Linux** para imagem minimalista

### ✅ Next.js Otimizado
- **Standalone mode** ativado
- **Compressão** habilitada
- **Headers de segurança** configurados
- **Telemetria desabilitada**

### ✅ Segurança
- Headers de segurança (X-Frame-Options, X-Content-Type-Options, etc.)
- Usuário não-root no container
- Variáveis de ambiente protegidas

## 🔍 Verificação Pós-Deploy

1. ✅ Acesse a URL do projeto
2. ✅ Verifique se a página de login carrega
3. ✅ Teste o login com as credenciais
4. ✅ Verifique se as oportunidades são carregadas
5. ✅ Verifique os logs no painel do Easypanel

## 🐛 Troubleshooting

### Erro: "Build failed"
- Verifique se todas as variáveis de ambiente estão configuradas
- Verifique os logs do build no Easypanel
- Certifique-se de que o Dockerfile está na raiz do projeto

### Erro: "Cannot find module"
- Verifique se `package.json` está correto
- Limpe o cache do build e tente novamente

### Erro: "Port already in use"
- Verifique se a porta 3000 está disponível
- Altere a porta se necessário

### Aplicação não inicia
- Verifique os logs no painel do Easypanel
- Verifique se todas as variáveis de ambiente estão configuradas
- Verifique se o health check está funcionando

## 📝 Credenciais Padrão

- **Usuário**: `icone`
- **Senha**: `admin@2025`

⚠️ **IMPORTANTE**: Altere essas credenciais em produção!

## 🔄 Atualizações Futuras

Para atualizar a aplicação:

1. Faça push das alterações para o repositório Git
2. O Easypanel detectará automaticamente (se configurado)
3. Ou clique em **"Redeploy"** no painel

## 📚 Arquivos de Configuração

- `Dockerfile` - Configuração Docker otimizada
- `.dockerignore` - Arquivos ignorados no build
- `next.config.js` - Configuração Next.js com otimizações
- `easypanel.yml` - Referência de configuração (opcional)

## 🎯 Performance Esperada

- **Tamanho da imagem**: ~150-200MB
- **Tempo de build**: 2-4 minutos
- **Tempo de inicialização**: 5-10 segundos
- **Uso de memória**: ~200-300MB em idle
- **Uso de CPU**: Mínimo em idle

## 📞 Suporte

Para problemas ou dúvidas, verifique:
1. Logs no painel do Easypanel
2. Documentação do Easypanel
3. Documentação do Next.js

---

**Criado com ❤️ para deploy otimizado no Easypanel**

