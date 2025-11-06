# CRM - Sistema de Oportunidades

Aplicação Next.js para listar e gerenciar oportunidades do CRM.

## Instalação

```bash
npm install
```

## Configuração

**IMPORTANTE:** Copie o arquivo `.env.local.example` para `.env.local`:

```bash
# Windows PowerShell
Copy-Item .env.local.example .env.local

# Windows CMD
copy .env.local.example .env.local
```

O arquivo `.env.local` deve conter:

```env
# Configurações da API Sprinthub
NEXT_PUBLIC_SPRINTHUB_API_TOKEN=ba11d7d9-e9c2-412d-ab91-06090cdae5c7
NEXT_PUBLIC_SPRINTHUB_INSTANCE=icone
NEXT_PUBLIC_SPRINTHUB_API_URL=https://sprinthub-api-master.sprinthub.app

# Credenciais de Login
NEXT_PUBLIC_LOGIN_USERNAME=icone
NEXT_PUBLIC_LOGIN_PASSWORD=admin@2025
```

## Executar

```bash
npm run dev
```

Acesse: http://localhost:3000

## Funcionalidades

- ✅ Sistema de autenticação com login/logout
- ✅ Proteção de rotas (apenas usuários autenticados)
- ✅ Listagem de oportunidades em cards
- ✅ Busca por nome, aluno, curso, série, unidade ou telefone
- ✅ Efetivação de matrícula com modal
- ✅ Design moderno e responsivo
- ✅ Variáveis de ambiente para segurança
- ✅ Loading states e tratamento de erros

## Credenciais de Acesso

- **Usuário:** icone
- **Senha:** admin@2025

## Tecnologias

- Next.js 14
- React 18
- Tailwind CSS
- shadcn/ui (componentes modernos)
- Lucide React (ícones)
- Axios

