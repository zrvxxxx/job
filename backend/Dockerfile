FROM node:22-alpine AS base
RUN corepack enable pnpm
WORKDIR /app
COPY package*.json pnpm-lock.yaml pnpm-workspace.yaml ./

FROM base AS development
RUN CI=true pnpm install
COPY . .
EXPOSE 3000
CMD ["pnpm", "run", "dev"]

FROM base AS builder
COPY . .
RUN CI=true pnpm install
RUN npx tsc && npx tsc-alias

FROM node:22-alpine AS production
RUN corepack enable pnpm
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN CI=true pnpm i --prod --frozen-lockfile && pnpm store prune
COPY --from=builder /app/dist ./dist
USER node
EXPOSE 3000
CMD ["node", "./dist/src/index.js"]
