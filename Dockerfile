# Etapa 1: Build
FROM node:18-alpine AS builder

WORKDIR /app

# Argumentos de build para variáveis de ambiente
ARG NEXT_PUBLIC_SPRINTHUB_API_TOKEN
ARG NEXT_PUBLIC_SPRINTHUB_INSTANCE
ARG NEXT_PUBLIC_SPRINTHUB_API_URL
ARG NEXT_PUBLIC_LOGIN_USERNAME
ARG NEXT_PUBLIC_LOGIN_PASSWORD

# Definir como variáveis de ambiente para o build
ENV NEXT_PUBLIC_SPRINTHUB_API_TOKEN=$NEXT_PUBLIC_SPRINTHUB_API_TOKEN
ENV NEXT_PUBLIC_SPRINTHUB_INSTANCE=$NEXT_PUBLIC_SPRINTHUB_INSTANCE
ENV NEXT_PUBLIC_SPRINTHUB_API_URL=$NEXT_PUBLIC_SPRINTHUB_API_URL
ENV NEXT_PUBLIC_LOGIN_USERNAME=$NEXT_PUBLIC_LOGIN_USERNAME
ENV NEXT_PUBLIC_LOGIN_PASSWORD=$NEXT_PUBLIC_LOGIN_PASSWORD

# Copiar package.json e package-lock.json
COPY package*.json ./

# Instalar dependências
RUN npm ci

# Copiar arquivos de configuração
COPY next.config.js ./
COPY postcss.config.js ./
COPY tailwind.config.js ./
COPY jsconfig.json ./

# Copiar código fonte
COPY app ./app
COPY components ./components
COPY lib ./lib
COPY public ./public

# Build da aplicação
RUN npm run build

# Etapa 2: Produção
FROM node:18-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV NEXT_TELEMETRY_DISABLED=1

# Criar usuário não-root para segurança
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copiar apenas arquivos necessários do standalone build
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

# Expor porta
EXPOSE 3000

ENV HOSTNAME="0.0.0.0"

# Comando para iniciar usando o servidor standalone
CMD ["node", "server.js"]

