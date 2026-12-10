# ---- 1. Build the site ----
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# ---- 2. The mini backend's dependencies (nodemailer only) ----
FROM node:24-alpine AS api
WORKDIR /app/server
COPY server/package.json server/package-lock.json ./
RUN npm ci --omit=dev

# ---- 3. Run: Caddy serves the built files and passes /api/* to Node ----
FROM node:24-alpine
RUN apk add --no-cache caddy
WORKDIR /app
COPY Caddyfile /etc/caddy/Caddyfile
COPY --from=build /app/out /srv
COPY --from=api /app/server/node_modules ./server/node_modules
COPY server/package.json server/index.js server/emails.js ./server/
COPY start.sh ./
ENV NODE_ENV=production
# SMTP settings come from the service's variables (see server/.env.example)
CMD ["sh", "start.sh"]
