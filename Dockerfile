FROM nginxinc/nginx-unprivileged:1.31.7-alpine
COPY site /usr/share/nginx/html
