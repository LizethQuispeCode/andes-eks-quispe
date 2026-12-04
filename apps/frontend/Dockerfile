FROM busybox AS build
COPY index.html /site/index.html

FROM nginxinc/nginx-unprivileged:alpine
COPY --from=build /site /usr/share/nginx/html
EXPOSE 8080
