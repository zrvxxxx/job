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
RUN corepack enable pnpm
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN CI=true pnpm i --prod --frozen-lockfile && pnpm store prune
COPY --from=builder /app/dist ./dist
EXPOSE 3000
USER node
CMD ["node", "./dist/src/index.js"]
