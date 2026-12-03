#!/bin/sh
# Custom entrypoint for Nginx running as non-root user
# Runs as root to set up permissions, then Nginx will drop privileges

# Create writable directories for nginx
mkdir -p /tmp/nginx_body /tmp/nginx_proxy /tmp/nginx_fastcgi /tmp/nginx_uwsgi /tmp/nginx_scgi
mkdir -p /var/run/nginx

# Ensure nginx user owns all writable directories
chown -R nginx:nginx /tmp/nginx_* /var/run/nginx /var/cache/nginx /var/log/nginx /usr/share/nginx/html

# Ensure /var/run/nginx has correct permissions
chmod 755 /var/run/nginx

# Replace PID location in main nginx config (if not already done)
if grep -q '^pid /var/run/nginx\.pid;' /etc/nginx/nginx.conf; then
  sed -i 's|^pid /var/run/nginx\.pid;|pid /tmp/nginx.pid;|' /etc/nginx/nginx.conf
fi

# Start nginx with daemon off (Nginx will drop privileges to nginx user via user directive in config)
exec nginx -g "daemon off;"
