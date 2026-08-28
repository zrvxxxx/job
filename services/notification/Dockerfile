FROM node:22-alpine AS base
WORKDIR /app
RUN corepack enable pnpm
COPY package*.json pnpm-lock.yaml ./

FROM base AS development
RUN pnpm install
COPY . .
EXPOSE 3000
CMD ["pnpm", "run", "dev"]

FROM base AS builder
RUN pnpm install
COPY . .
RUN npx tsc && npx tsc-alias

FROM node:22-alpine AS production
WORKDIR /app
ENV NODE_ENV=production
RUN apk add --no-cache nginx gettext supervisor libc6-compat
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./
COPY nginx.conf /etc/nginx/nginx.conf.template
COPY supervisor.conf /etc/supervisor/supervisord.conf
EXPOSE 3000 3001
CMD envsubst '${PORT}' < /etc/nginx/nginx.conf.template > /etc/nginx/nginx.conf && \
    /usr/bin/supervisord -c /etc/supervisor/supervisord.conf
