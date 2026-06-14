FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npx tsc -w 
RUN npx tsc-alias -w
CMD ["node", "--watch", "./dist/index.js"]

