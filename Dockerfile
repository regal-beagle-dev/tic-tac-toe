FROM nginxinc/nginx-unprivileged:1.30.6-alpine
COPY site /usr/share/nginx/html
