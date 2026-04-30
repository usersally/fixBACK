# FixIt Backend — NestJS API

Plateforme de mise en relation pour services à domicile (plomberie, électricité, ménage, etc.).

## Stack

- **Framework**: NestJS + TypeScript
- **Base de données**: MongoDB (Mongoose)
- **Auth**: JWT (Passport)
- **Docs**: Swagger UI sur `/api/docs`

---

## Installation

```bash
# 1. Cloner et installer
npm install

# 2. Variables d'environnement
cp .env.example .env
# → Éditer .env avec ta MONGO_URI et JWT_SECRET

# 3. Lancer en développement
npm run start:dev
```

L'API sera disponible sur `http://localhost:3000`
La doc Swagger sur `http://localhost:3000/api/docs`

---

## Structure

```
src/
├── auth/              # POST /api/auth/register | login
├── users/             # Schéma User + Admin: sellers, update user
├── announces/         # CRUD annonces + filtres + modération admin
├── ratings/           # Notes 1–5 par annonce
├── favorites/         # Favoris utilisateur
├── common/
│   ├── enums.ts       # Role, AnnounceStatus, Category
│   ├── guards/        # JwtAuthGuard, RolesGuard
│   └── decorators/    # @GetUser(), @Roles()
├── app.module.ts
└── main.ts            # Swagger setup, ValidationPipe, CORS
```

---

## Routes API

### Auth (public)
| Méthode | Route | Description |
|---------|-------|-------------|
| POST | `/api/auth/register` | Inscription |
| POST | `/api/auth/login` | Connexion → JWT |

### Annonces (public)
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/api/announces` | Liste approuvées (filtrable) |
| GET | `/api/announces/:id` | Détail annonce |

**Query params disponibles**: `?category=Plomberie&wilaya=Oran&commune=...&minPrice=500&maxPrice=5000`

### Annonces (auth requis)
| Méthode | Route | Description |
|---------|-------|-------------|
| POST | `/api/announces` | Créer (status: pending) |
| PATCH | `/api/announces/:id` | Modifier la sienne |
| DELETE | `/api/announces/:id` | Supprimer la sienne |

### Ratings (auth requis)
| Méthode | Route | Description |
|---------|-------|-------------|
| POST | `/api/ratings/:announceId` | Noter (1–5) |
| PATCH | `/api/ratings/:id` | Modifier sa note |
| DELETE | `/api/ratings/:id` | Supprimer sa note |
| GET | `/api/ratings/announce/:announceId/stats` | Moyenne + count |

### Favoris (auth requis)
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/api/favorites` | Mes favoris |
| POST | `/api/favorites/:announceId` | Ajouter |
| DELETE | `/api/favorites/:announceId` | Retirer |

### Admin (role: admin)
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/api/admin/sellers` | Tous les vendeurs |
| PATCH | `/api/admin/users/:id` | Modifier un utilisateur |
| GET | `/api/admin/announces` | Toutes les annonces (incl. pending) |
| PATCH | `/api/admin/announces/:id/status` | Approuver / Rejeter |

---

## Catégories disponibles

`Plomberie` · `Electricité` · `Peinture` · `Maçonnerie` · `Ménage` · `Beauté` · `Livraison` · `Charpenterie` · `Baby sitting` · `Jardinage`

---

## Statuts d'annonce

| Statut | Visible publiquement | Description |
|--------|---------------------|-------------|
| `pending` | Non | Défaut à la création |
| `approved` | Oui | Validée par l'admin |
| `rejected` | Non | Rejetée par l'admin |

---

## Créer un compte admin

Directement en base de données (MongoDB), passer le champ `role` à `"admin"` sur l'utilisateur cible. Il n'y a pas de route d'inscription admin exposée par design.

```js
// MongoDB shell
db.users.updateOne({ email: "admin@fixit.dz" }, { $set: { role: "admin" } })
```
