#!/usr/bin/env bash
# Деплой «Люблю обувь» на VPS Timeweb: код, сборка, pm2, Nginx.
# Запуск из Git Bash:  bash deploy.sh
set -euo pipefail

HOST="root@201.51.27.185"
KEY="${KEY:-C:/my-claude/k}"
REMOTE_DIR="/var/www/love-shoes"

cd "$(dirname "$0")"

echo "→ копирую код на $HOST"
# data/ (заказы) и .env.local на сервере не входят в удаляемые папки.
tar czf - --exclude='*.bak' app components lib public package.json package-lock.json next.config.mjs jsconfig.json |
  ssh -i "$KEY" "$HOST" "mkdir -p $REMOTE_DIR && cd $REMOTE_DIR && rm -rf app components lib public && tar xzf -"

if [ -f .env.local ]; then
  echo "→ передаю .env.local"
  scp -i "$KEY" .env.local "$HOST:$REMOTE_DIR/.env.local"
fi

echo "→ сборка и перезапуск"
ssh -i "$KEY" "$HOST" 'bash -s' <<'REMOTE'
set -euo pipefail
APP=love-shoes
PORT=3100
DOMAIN=201.51.27.185
cd /var/www/$APP

mkdir -p data
chmod 700 data
if [ -f .env.local ]; then
  chmod 600 .env.local
else
  echo "ВНИМАНИЕ: нет .env.local — заказы сохранятся в файл, но не придут в Telegram"
fi

if ! pm2 describe $APP >/dev/null 2>&1 && ss -ltn | grep -q ":$PORT "; then
  echo "Порт $PORT занят другим приложением" >&2
  exit 1
fi

npm ci --no-audit --no-fund
npm run build

if pm2 describe $APP >/dev/null 2>&1; then
  pm2 restart $APP --update-env
else
  pm2 start node_modules/next/dist/bin/next --name $APP -- start -p $PORT -H 127.0.0.1
fi
pm2 save

# Конфиг создаётся один раз, чтобы не затереть будущие правки certbot.
CONF=/etc/nginx/sites-available/$APP
if [ ! -f $CONF ]; then
  cat > $CONF <<NGINX
server {
    listen 80;
    server_name $DOMAIN;

    location / {
        proxy_pass http://127.0.0.1:$PORT;
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
NGINX
  ln -sf $CONF /etc/nginx/sites-enabled/$APP
  if ! nginx -t; then
    rm -f /etc/nginx/sites-enabled/$APP $CONF
    exit 1
  fi
  systemctl reload nginx
fi

sleep 3
curl -fsS -o /dev/null -w "приложение отвечает: %{http_code}\n" http://127.0.0.1:$PORT/
REMOTE

echo "→ готово: http://201.51.27.185/"
