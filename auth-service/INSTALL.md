# Installation nest 

## commande pour commencer

- npm i -g @nestjs/cli [installe le CLI de nest]
- nest new auth-service [Créer l'application]

## On rentre dans le nouveau fichier 

Puis on installe les dépendances utiles 

- npm install @nestjs/jwt @nestjs/passport passport passport-jwt bcrypt [Jeton d'authentification, etc...]
- npm install --save-dev @types/bcrypt [Crypter les mot de passe, etc...]