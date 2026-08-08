# =========================
# Build Stage
# =========================
FROM node:22 AS build

WORKDIR /app

COPY project/package*.json ./
COPY project/tsconfig*.json ./

RUN npm ci

COPY project/src ./src

RUN npm run build


# =========================
# Production Stage
# =========================
FROM node:22-alpine AS production

WORKDIR /app

ENV NODE_ENV=production

COPY project/package*.json ./
COPY project/tsconfig*.json ./

RUN npm ci --omit=dev

COPY --from=build /app/dist ./dist

EXPOSE 3000

CMD ["node", "dist/main.js"]