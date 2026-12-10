#!/bin/sh
# Starts the two processes in the container (see Dockerfile):
#   the mini backend (server/index.js) and Caddy (the site + /api/* → backend).
# If either one stops, the container stops too, so the host restarts it.

node server/index.js &
API=$!

caddy run --config /etc/caddy/Caddyfile --adapter caddyfile &
WEB=$!

trap 'kill $API $WEB 2>/dev/null' INT TERM

while kill -0 $API 2>/dev/null && kill -0 $WEB 2>/dev/null; do
  sleep 2
done

echo "a process stopped: shutting down" >&2
kill $API $WEB 2>/dev/null
exit 1
