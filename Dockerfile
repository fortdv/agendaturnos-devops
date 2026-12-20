FROM nginx:alpine
COPY web/vista/ /usr/share/nginx/html/
COPY web/modelo/ /usr/share/nginx/html/modelo/
COPY web/controlador/ /usr/share/nginx/html/controlador/
