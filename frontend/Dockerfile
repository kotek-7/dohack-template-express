FROM node:18-alpine as builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . ./
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/build/client /usr/share/nginx/html
COPY --from=builder /app/build/server /usr/share/nginx/html/server

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]