#!/usr/bin/env sh
# Run from the repository/deployment directory. The archive contains private data.
set -eu
umask 077
mkdir -p "${BACKUP_DIR:-backups}"
file="${BACKUP_DIR:-backups}/behin-$(date -u +%Y%m%dT%H%M%SZ).dump"
trap 'rm -f "$file"' HUP INT TERM
if docker compose exec -T db pg_dump -U behin_owner -d behin --format=custom > "$file"; then
  printf 'Private backup created: %s\n' "$file"
else
  rm -f "$file"
  exit 1
fi
