#!/bin/sh
set -e

DB_HOST="${DB_HOST:-localhost}"
DB_PORT="${DB_PORT:-5432}"
MAX_ATTEMPTS=30

echo "Waiting for database at $DB_HOST:$DB_PORT..."
attempt=0
until node -e "
  require('net')
    .connect({ host: process.argv[1], port: Number(process.argv[2]) })
    .on('connect', () => process.exit(0))
    .on('error', () => process.exit(1));
" "$DB_HOST" "$DB_PORT" 2>/dev/null; do
  attempt=$((attempt + 1))
  if [ "$attempt" -ge "$MAX_ATTEMPTS" ]; then
    echo "Database at $DB_HOST:$DB_PORT did not become available after $MAX_ATTEMPTS attempts" >&2
    exit 1
  fi
  sleep 1
done
echo "Database is up, running migrations..."

node_modules/.bin/typeorm migration:run -d dist/data-source.js

exec "$@"
