FROM node:24-alpine

RUN apk add --no-cache bash git python3 make g++

WORKDIR /opt/vialidad-api

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3030

CMD ["npm", "run", "start:dev"]
