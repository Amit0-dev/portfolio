FROM node:24-slim AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ARG GITHUB_CONTENT_OWNER
ARG GITHUB_CONTENT_REPO
ARG GITHUB_CONTENT_BRANCH
ARG GITHUB_API=https://api.github.com

ENV GITHUB_CONTENT_OWNER=$GITHUB_CONTENT_OWNER
ENV GITHUB_CONTENT_REPO=$GITHUB_CONTENT_REPO
ENV GITHUB_CONTENT_BRANCH=$GITHUB_CONTENT_BRANCH
ENV GITHUB_API=$GITHUB_API

RUN --mount=type=secret,id=github_token \
    sh -c 'if [ -s /run/secrets/github_token ]; then GITHUB_TOKEN="$(cat /run/secrets/github_token)" npm run build; else npm run build; fi'

FROM node:24-slim AS production

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

RUN groupadd --system --gid 1001 nodejs \
  && useradd --system --uid 1001 --gid nodejs nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

CMD ["node", "server.js"]
