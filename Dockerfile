FROM node:20-alpine AS builder

ARG GH_TOKEN
ENV GH_TOKEN=${GH_TOKEN}

WORKDIR /app

COPY npmrc.sh package*.json tsconfig*.json ./
RUN chmod +x ./npmrc.sh && sh ./npmrc.sh
RUN npm ci

COPY . .
RUN npm run build

FROM node:20-alpine AS runner

WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist

EXPOSE 50052

CMD ["node", "dist/main"]