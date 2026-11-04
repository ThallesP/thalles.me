# syntax=docker/dockerfile:1
# Build context: the committed tree (scripts/deploy.sh pipes `git archive HEAD` in).
FROM node:24-slim AS base
COPY --from=oven/bun:1.4 /usr/local/bin/bun /usr/local/bin/bun
ENV TURBO_TELEMETRY_DISABLED=1 NEXT_TELEMETRY_DISABLED=1
WORKDIR /app

FROM base AS build
COPY . .
RUN bun install --frozen-lockfile
# The build prerenders every page, so it needs the same variables as the running site.
RUN --mount=type=secret,id=env,target=/app/apps/web/.env bun run build

FROM base
ENV NODE_ENV=production
COPY --from=build /app /app
EXPOSE 3000
CMD ["bun", "run", "--filter", "web", "start"]
