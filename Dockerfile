FROM node:24-alpine

RUN apk add --no-cache bash git python3 make g++

WORKDIR /opt/vialidad-api

# Copiar package.json y lock primero
COPY package*.json ./

# Instalar dependencias (incluyendo dev)
RUN npm install

# Copiar el resto del código
COPY . .

EXPOSE 8030

# Modo desarrollo con hot-reload
CMD ["npm", "run", "start:dev"]