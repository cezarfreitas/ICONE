# 🚀 Deploy no Easypanel

## Pré-requisitos
- Conta no Easypanel
- Projeto criado no Easypanel
- Repositório Git (recomendado) ou upload manual

## Instruções de Deploy

### 1. Preparar o Repositório

**Se usar Git:**
```bash
git add .
git commit -m "Preparar deploy"
git push
```

**Se usar upload manual:**
Envie todos os arquivos do projeto (exceto node_modules e .next)

### 2. Configurar Variáveis de Ambiente no Easypanel

⚠️ **CRÍTICO**: Configure as variáveis ANTES de fazer o deploy!

No painel do Easypanel, vá em **Environment Variables** e adicione:

**Build Args (necessário para build):**
```env
NEXT_PUBLIC_SPRINTHUB_API_TOKEN=ba11d7d9-e9c2-412d-ab91-06090cdae5c7
NEXT_PUBLIC_SPRINTHUB_INSTANCE=icone
NEXT_PUBLIC_SPRINTHUB_API_URL=https://sprinthub-api-master.sprinthub.app
NEXT_PUBLIC_LOGIN_USERNAME=icone
NEXT_PUBLIC_LOGIN_PASSWORD=admin@2025
```

**Runtime Variables (opcional):**
```env
NODE_ENV=production
PORT=3000
```

💡 **Dica**: No Easypanel, marque as variáveis NEXT_PUBLIC_* como "Build Args" se houver a opção, caso contrário elas serão passadas automaticamente.

### 3. Configuração do Easypanel

**No painel do Easypanel:**

1. **Source**: Conecte seu repositório Git ou faça upload
2. **Build Type**: Dockerfile
3. **Dockerfile Path**: `./Dockerfile` (padrão)
4. **Port**: `3000`
5. **Health Check**: `/` (opcional)

### 4. Iniciar Deploy

Clique em **Deploy** e aguarde:
- ⏳ Build do Docker (2-3 minutos)
- ✅ Deploy completo
- 🌐 URL disponível

## Arquivos Incluídos

```
deploy.zip
├── Dockerfile              # Configuração Docker otimizada
├── .dockerignore          # Arquivos ignorados no build
├── package.json           # Dependências
├── package-lock.json      # Lock de dependências
├── next.config.js         # Configuração Next.js
├── postcss.config.js      # Configuração PostCSS
├── tailwind.config.js     # Configuração Tailwind
├── jsconfig.json          # Configuração JavaScript
├── app/                   # Código da aplicação
├── components/            # Componentes UI
├── lib/                   # Utilitários
├── public/                # Arquivos públicos
└── .env.example          # Exemplo de variáveis

```

## Credenciais Padrão

- **Usuário**: icone
- **Senha**: admin@2025

## Suporte

Criado com ❤️ por IDE | Negócios Digitais

