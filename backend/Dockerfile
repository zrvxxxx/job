FROM node:20-alpine
WORKDIR /app
EXPOSE 3000
COPY package*.json ./
RUN npm install --force
COPY . .
RUN npx tsc && npx tsc-alias
CMD ["npm", "run", "dev"]

