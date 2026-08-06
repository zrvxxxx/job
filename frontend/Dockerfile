FROM node:22-alpine
WORKDIR /app
RUN corepack enable pnpm
COPY package*.json pnpm-lock.yaml .npmrc ./
RUN pnpm install --no-frozen-lockfile --ignore-scripts
COPY . .
EXPOSE 5173
CMD ["pnpm", "run", "dev"]
