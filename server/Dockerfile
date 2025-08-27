# 1) Base image
FROM node:20-alpine AS base
WORKDIR /app

# 2) Install deps separately for better caching
COPY package.json package-lock.json* pnpm-lock.yaml* yarn.lock* ./
RUN npm ci --omit=dev || npm install --omit=dev

# 3) Copy source
COPY ./src ./src

# 4) Expose and run
ENV PORT=3000
EXPOSE 3000
CMD ["node", "src/index.js"]
