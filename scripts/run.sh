#!/usr/bin/env bash

set -euo pipefail

# Absolute project root (this script's parent dir two levels up)
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
cd "$PROJECT_ROOT"

# Detect package manager (pnpm > bun > yarn > npm)
if command -v pnpm >/dev/null 2>&1; then
  PM=pnpm
elif command -v bun >/dev/null 2>&1; then
  PM=bun
elif command -v yarn >/dev/null 2>&1; then
  PM=yarn
else
  PM=npm
fi

echo "Using package manager: $PM"

# Install dependencies if node_modules is missing or empty
if [ ! -d node_modules ] || [ -z "$(ls -A node_modules 2>/dev/null || true)" ]; then
  echo "Installing dependencies..."
  if [ "$PM" = "yarn" ]; then
    yarn install --frozen-lockfile || yarn install
  elif [ "$PM" = "pnpm" ]; then
    pnpm install --frozen-lockfile || pnpm install
  elif [ "$PM" = "bun" ]; then
    bun install
  else
    npm ci || npm install
  fi
fi

# Choose command (dev by default; use START=1 to run production)
PORT="${PORT:-3000}"
HOST="${HOST:-0.0.0.0}"

if [ "${START:-0}" = "1" ]; then
  echo "Building for production..."
  if [ "$PM" = "yarn" ]; then
    yarn build
    HOSTNAME="$HOST" HOST="$HOST" PORT="$PORT" yarn start
  elif [ "$PM" = "pnpm" ]; then
    pnpm build
    HOSTNAME="$HOST" HOST="$HOST" PORT="$PORT" pnpm start
  elif [ "$PM" = "bun" ]; then
    bun run build
    HOSTNAME="$HOST" HOST="$HOST" PORT="$PORT" bun run start
  else
    npm run build
    HOSTNAME="$HOST" HOST="$HOST" PORT="$PORT" npm run start
  fi
else
  echo "Starting development server on $HOST:$PORT..."
  if [ "$PM" = "yarn" ]; then
    HOSTNAME="$HOST" HOST="$HOST" PORT="$PORT" yarn dev
  elif [ "$PM" = "pnpm" ]; then
    HOSTNAME="$HOST" HOST="$HOST" PORT="$PORT" pnpm dev
  elif [ "$PM" = "bun" ]; then
    HOSTNAME="$HOST" HOST="$HOST" PORT="$PORT" bun run dev
  else
    HOSTNAME="$HOST" HOST="$HOST" PORT="$PORT" npm run dev
  fi
fi


