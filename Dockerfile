FROM node:22-slim AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ARG PUBLIC_SITE_URL=https://imalathanem.com
ARG PUBLIC_PANEL_URL=https://panel.imalathanem.com
ARG PUBLIC_API_URL=https://api.imalathanem.com
ENV PUBLIC_SITE_URL=$PUBLIC_SITE_URL PUBLIC_PANEL_URL=$PUBLIC_PANEL_URL PUBLIC_API_URL=$PUBLIC_API_URL
ARG PUBLIC_WHATSAPP_NUMBER
ARG PUBLIC_PLAUSIBLE_SCRIPT
RUN npm run build

FROM nginx:1.27-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
