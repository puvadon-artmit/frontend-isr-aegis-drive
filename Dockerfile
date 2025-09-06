FROM node:lts-alpine3.20 AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat

WORKDIR /app

# Install dependencies based on the preferred package manager
COPY package.json yarn.lock* package-lock.json* pnpm-lock.yaml* ./
RUN \
  if [ -f yarn.lock ]; then yarn --frozen-lockfile; \
  elif [ -f package-lock.json ]; then npm ci; \
  elif [ -f pnpm-lock.yaml ]; then corepack enable pnpm && pnpm i; \
  else echo "Lockfile not found." && exit 1; \
  fi


# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# This will do the trick, use the corresponding env file for each environment.
COPY .env .env
RUN npm i sharp
# Set environment
ENV NEXT_PUBLIC_API_URL=http://localhost:6767/api/
# ENV NEXT_PUBLIC_APP_HOST=http://localhost:3000/
# ENV NEXT_PUBLIC_APP_GO_API_URL=http://127.0.0.1:8000/
# ENV NEXT_PUBLIC_APP_PIXEL_ID=502361255711624
# ENV NEXT_PUBLIC_APP_GOOGLE_MAP_API=AIzaSyBbutGc74v2pli5uGTppj6R-l2-XXsNvaM
# ENV NEXT_PUBLIC_RECAPTCHA_SITE_KEY=6Lfv2EEqAAAAANFm19dGcYmszGknB4lxHPpX_i9m
# ENV RECAPTCHA_SECRET_KEY=6Lfv2EEqAAAAALl2wMsjI40uThycTANAp_HVF2ay
# ENV I18NEXUS_API_KEY=1BpjxbPMNav_4YFTNIWk9Q
# ENV NEXT_SHARP_PATH=/tmp/node_modules/sharp
RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_SHARP_PATH=/tmp/node_modules/sharp

RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/build/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/build/static ./build/static
COPY --from=builder --chown=nextjs:nodejs /app/build/cache ./build/cache
RUN rm .env
USER nextjs

EXPOSE 13002
ENV TZ='Asia/Bangkok'
ENV PORT=13002
ENV HOSTNAME=0.0.0.0
CMD ["node", "server.js"]