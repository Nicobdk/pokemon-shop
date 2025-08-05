# Étape 1 : build de l'app React
FROM node:20 AS builder

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Étape 2 : serveur web pour servir le build (nginx)
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html

# Supprimer le default.conf si nécessaire
RUN rm /etc/nginx/conf.d/default.conf

# Créer un nouveau config nginx
COPY nginx.conf /etc/nginx/conf.d

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
