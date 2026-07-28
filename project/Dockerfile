# =========================
# Build Stage
# =========================
FROM node:22 AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY src ./src


# =========================
# Production Stage
# =========================
FROM node:22-alpine AS production

WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./

RUN npm ci --omit=dev

COPY --from=build /app/src ./src

EXPOSE 3000

CMD ["node", "src/server.js"]