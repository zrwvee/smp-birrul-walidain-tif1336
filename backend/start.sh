#!/bin/sh
set -eu
if [ "${RUN_SEED_DATA:-false}" = true ] && [ "${USE_S3:-false}" != true ]; then
  echo "Aktifkan USE_S3=true sebelum impor di Render." >&2
  exit 1
fi
.venv/bin/python manage.py migrate --noinput
if [ "${RUN_SEED_DATA:-false}" = true ]; then
  .venv/bin/python manage.py seed_data
fi
exec .venv/bin/gunicorn config.wsgi:application --bind "0.0.0.0:${PORT:-8000}" --no-control-socket --workers 2
