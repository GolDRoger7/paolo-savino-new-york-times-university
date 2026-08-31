# --- Stage 1: build ---
# Compila l'app React/Vite in file statici (dist/).
FROM node:20-alpine AS build

WORKDIR /app

# Copiamo solo i manifest per sfruttare la cache dei layer Docker:
# se package.json non cambia, npm install non viene rieseguito ad ogni build.
# Usiamo "npm install" (non "npm ci") perche' il progetto viene gestito anche
# via editor web di GitHub, dove aggiornare package-lock.json a mano non e'
# praticabile: npm install si allinea a package.json senza richiedere che il
# lockfile sia perfettamente sincronizzato.
COPY package.json ./
RUN npm install

COPY . .

# La API key del NYT viene iniettata a build-time (Vite la "brucia" nel bundle).
# In CI arriva da GitHub Secrets, mai da un file committato.
ARG VITE_NYT_API_KEY
ARG VITE_SENTRY_DSN
ENV VITE_NYT_API_KEY=$VITE_NYT_API_KEY
ENV VITE_SENTRY_DSN=$VITE_SENTRY_DSN

RUN npm run build

# --- Stage 2: serve ---
# L'immagine finale contiene solo Nginx + i file statici: niente Node,
# niente node_modules, niente sorgenti -> immagine piccola e superficie
# d'attacco ridotta.
FROM nginx:1.27-alpine AS serve

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
