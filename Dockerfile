FROM oven/bun:slim AS builder
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run build

FROM oven/bun:slim
WORKDIR /app
RUN bun add serve
COPY --from=builder /app/dist ./dist
EXPOSE 4173
CMD ["./node_modules/.bin/serve", "-s", "dist", "-l", "4173"]
