# syntax=docker/dockerfile:1

FROM node:24-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# NestJS Observe browser key and release (git SHA), inlined into the client bundle.
# Unset (local builds) = no reporting.
ARG NEXT_PUBLIC_OBSERVE_KEY
ARG NEXT_PUBLIC_OBSERVE_RELEASE
RUN npm run build
# With an upload token (CI only), tag the browser bundles with debug ids and upload their
# source maps to Observe. A failed upload only warns: it must not block a deploy.
# Either way the maps and their sourceMappingURL comments are removed, so the image never
# serves them and DevTools doesn't 404 on every chunk.
RUN --mount=type=secret,id=observe_upload_token,env=OBSERVE_UPLOAD_TOKEN \
    if [ -n "$OBSERVE_UPLOAD_TOKEN" ] && [ -n "$NEXT_PUBLIC_OBSERVE_RELEASE" ]; then \
      { npx @nestjs/observe-browser sourcemaps inject .next/static && \
        npx @nestjs/observe-browser sourcemaps upload .next/static \
          --release "$NEXT_PUBLIC_OBSERVE_RELEASE" --url-prefix "~/_next/static" || \
        echo "WARNING: Observe source map upload failed; deploying without it."; }; \
    fi && \
    find .next/static -name '*.map' -delete && \
    find .next/static \( -name '*.js' -o -name '*.css' \) \
      -exec sed -i -e '/^\/\/# sourceMappingURL=/d' -e '/^\/\*# sourceMappingURL=.*\*\/$/d' {} +

FROM node:24-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production HOSTNAME=0.0.0.0 PORT=3000
# server.js doesn't copy public/ or .next/static itself (see next.config.ts output docs).
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
EXPOSE 3000
CMD ["node", "server.js"]
