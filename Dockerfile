# ---------- BUILD STAGE ----------
FROM node:20-alpine AS builder
# Install build deps
RUN apk add --no-cache git build-base python3

WORKDIR /app

# Install pnpm via corepack to ensure stable pnpm version
RUN corepack enable \
 && corepack prepare pnpm@latest --activate

# Copy package files first (leverage layer caching)
COPY package.json pnpm-lock.yaml* ./

# Install dependencies (production+dev needed for build)
RUN pnpm install --frozen-lockfile

# Copy source code
COPY . .

# Build the Next.js app
RUN pnpm build

# ---------- PRODUCTION STAGE ----------
FROM node:20-alpine AS runner
WORKDIR /app

# Ensure pnpm available (not strictly required at runtime but good to have)
RUN corepack enable \
 && corepack prepare pnpm@latest --activate

# Copy only what we need from builder
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json
# if you rely on next.config.js or other runtime files
COPY --from=builder /app/next.config.js ./next.config.js

# If you use environment variables, set defaults (or pass at runtime)
ENV NODE_ENV=production
EXPOSE 3000

# Start the Next.js production server
CMD ["pnpm", "start"]
