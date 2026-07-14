# ── 1. Main site: HTTPS, non-www only ──────────────────
server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name jeromejoseph.com;

    ssl_certificate /etc/letsencrypt/live/jeromejoseph.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/jeromejoseph.com/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;

    location = /favicon.ico {
        proxy_pass http://127.0.0.1:3000/favicon.ico;
        log_not_found off;
        access_log off;
    }

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;

        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    location /.well-known/acme-challenge/ {
        root /var/www/html;
    }

    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;

    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;

    access_log /var/log/nginx/deepgivan_access.log;
    error_log /var/log/nginx/deepgivan_error.log;
}

# ── 2. HTTPS www → HTTPS non-www ───────────────────────
server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name www.jeromejoseph.com;

    ssl_certificate /etc/letsencrypt/live/jeromejoseph.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/jeromejoseph.com/privkey.pem;
    include /etc/letsencrypt/options-ssl-nginx.conf;
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;

    return 301 https://jeromejoseph.com$request_uri;
}

# ── 3. All HTTP → HTTPS non-www ────────────────────────
server {
    listen 80;
    listen [::]:80;
    server_name jeromejoseph.com www.jeromejoseph.com;

    location /.well-known/acme-challenge/ {
        root /var/www/html;
    }

    return 301 https://jeromejoseph.com$request_uri;
}
