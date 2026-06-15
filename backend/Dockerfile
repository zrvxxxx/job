FROM node:20-alpine
WORKDIR /app
EXPOSE 3000
COPY package*.json ./
RUN npm install --force
COPY . .
RUN npx tsc
RUN npx tsc-alias
CMD ["node", "./dist/index.js"]

