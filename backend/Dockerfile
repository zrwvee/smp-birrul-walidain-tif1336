FROM python:3.12-slim
COPY --from=ghcr.io/astral-sh/uv:latest /uv /usr/local/bin/uv
WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 PORT=8000 PATH="/app/.venv/bin:$PATH" UV_CACHE_DIR=/tmp/uv-cache UV_PYTHON_DOWNLOADS=never
COPY pyproject.toml uv.lock ./
RUN uv sync --locked --no-dev --no-install-project
COPY . .
RUN python manage.py collectstatic --noinput && groupadd -r app && useradd -r -m -g app app \
 && mkdir -p media && chown -R app:app /app /tmp/uv-cache
USER app
EXPOSE 8000
CMD ["sh","-c","python manage.py migrate --noinput && exec gunicorn config.wsgi:application --bind 0.0.0.0:${PORT} --no-control-socket --workers 2"]
