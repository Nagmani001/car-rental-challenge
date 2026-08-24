FROM node:alpine

RUN apk add --no-cache curl

WORKDIR /usr/home/

RUN npm install -g pnpm@9

COPY package*.json .

RUN pnpm install

COPY . .

EXPOSE 8000

CMD ["pnpm", "dev"]
