FROM node:20-alpine AS builder

WORKDIR /app

RUN apk add --no-cache protobuf protobuf-dev bash

COPY package*.json tsconfig*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM node:20-alpine AS runner

WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY entrypoint.sh ./
RUN chmod +x entrypoint.sh

EXPOSE 50052

ENTRYPOINT ["./entrypoint.sh"]
CMD ["node", "dist/main"]