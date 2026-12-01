FROM node:24 AS build

WORKDIR /var/app/warga-report

COPY package.json package-lock.json ./
RUN npm ci
COPY ./ ./
RUN npm run build

FROM nginx

WORKDIR /var/app/warga-report
COPY --from=build /var/app/warga-report/dist .
COPY --from=build /var/app/warga-report/nginx/warga-report.conf /etc/nginx/conf.d/default.conf
CMD ["nginx", "-g", "daemon off;"]