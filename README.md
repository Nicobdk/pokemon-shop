
# 📘 Pokémon Shop - API Docs (Backend)

## 🔐 Auth Service (`localhost:3001`)

### POST `/auth/register`
**Description** : Enregistre un nouvel utilisateur  
**Body JSON :**
```json
{
  "email": "pikachu@kanto.com",
  "password": "raichu"
}
```

---

### POST `/auth/login`
**Description** : Authentifie l’utilisateur et retourne un token JWT  
**Body JSON :**
```json
{
  "email": "pikachu@kanto.com",
  "password": "raichu"
}
```

**Réponse :**
```json
{
  "access_token": "<JWT>"
}
```

---

### GET `/auth/profile`
**Description** : Retourne les infos du user connecté (via JWT)  
**Headers :**
```
Authorization: Bearer <access_token>
```

---

## 🎴 Product Service (`localhost:3002`)

### GET `/products`
**Description** : Retourne la liste des produits Pokémon  
**Headers :**
```
Authorization: Bearer <access_token>
```

---

### POST `/products`
**Description** : Ajoute un nouveau produit (protégé par JWT)  
**Headers :**
```
Authorization: Bearer <access_token>
Content-Type: application/json
```

**Body JSON :**
```json
{
  "id": 2,
  "name": "Peluche Pikachu",
  "description": "Trop mignonne, édition limitée",
  "price": 30,
  "imageUrl": "https://example.com/pikachu.jpg"
}
```
