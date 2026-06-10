FROM oven/bun:1-slim AS base

WORKDIR /app

COPY package.json bun.lock* ./

RUN bun install --frozen-lockfile --production

COPY . .

CMD ["bun", "run", "start"]
