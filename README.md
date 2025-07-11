ssh-keygen -t ed25519 -C "ec2-access-jerome-frontend" -f ~/.ssh/repo-jerome-frontend-key

cat ~/.ssh/repo-jerome-frontend-key.pub

nano ~/.ssh/config

Host github.com-jerome-frontend
  HostName github.com
  User git
  IdentityFile ~/.ssh/repo-jerome-frontend-key
  IdentitiesOnly yes

git clone git@github.com-jerome-frontend:deepgivan/jfrontend_new.git

<!-- frontend.conf -->

sudo nano /etc/nginx/conf.d/frontend.conf

# Temporary HTTP-only configuration for certificate generation
server {
    listen 80;
    server_name deepgivan.com www.deepgivan.com;
    
    # Reverse proxy to your app on port 3000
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
        
        # Timeout settings
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }
    
    # Allow Certbot to validate domain
    location /.well-known/acme-challenge/ {
        root /var/www/html;
    }
    
    # Basic security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    
    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;
    
    # Logs
    access_log /var/log/nginx/deepgivan_access.log;
    error_log /var/log/nginx/deepgivan_error.log;
}

sudo nginx -t
sudo systemctl status nginx
sudo systemctl restart nginx
sudo systemctl reload nginx

sudo dnf update
sudo dnf install certbot python3-certbot-nginx

sudo certbot --nginx -d deepgivan.com -d www.deepgivan.com

# Test renewal
sudo certbot renew --dry-run

# Add to crontab for automatic renewal
sudo crontab -e

# Add this line to check for renewal twice daily
0 12 * * * /usr/bin/certbot renew --quiet

-------------------------------------------------------------------------------------------------------

sudo nano /etc/nginx/sites-available/frontend.jeromejoseph.com

server {
    listen 80;
    listen [::]:80;
    server_name jeromejoseph.com www.jeromejoseph.com;

    # Reverse proxy to your app on port 3000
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
        
        # Timeout settings
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Allow Certbot to validate domain
    location /.well-known/acme-challenge/ {
        root /var/www/html;
    }

    # Basic security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;

    # Logs
    access_log /var/log/nginx/deepgivan_access.log;
    error_log /var/log/nginx/deepgivan_error.log;
}

sudo ln -s /etc/nginx/sites-available/frontend.jeromejoseph.com /etc/nginx/sites-enabled/

sudo certbot --nginx -d jeromejoseph.com -d www.jeromejoseph.com