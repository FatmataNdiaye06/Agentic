# Femmes Espoir — Caisse Sociale (MVP Sprint 1)

Application de démonstration pour la gestion des cotisations d'une caisse sociale.

## Stack
- Frontend : React + Vite + JavaScript + CSS
- Backend : Node.js + Express + ES Modules
- Stockage : store mémoire JavaScript

## Prérequis
Node.js 20+ et npm.

## Installation et démarrage

Ouvrir deux terminaux.

### Backend
```bash
cd backend
npm install
npm run dev
```
API : http://localhost:3001

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Interface : http://localhost:5173

## Profils de démonstration
- Mariama Sow — TRESORIERE
- Aminata Fall — PRESIDENTE
- Awa Diallo — MEMBRE
- Fatou Ndiaye — MEMBRE

Le sélecteur de rôle simule l'identité via les en-têtes `x-user-id` et `x-user-role`.
**Ce mécanisme n'est pas une authentification sécurisée** : il est réservé au MVP local. En production, ces valeurs doivent être issues d'une session ou d'un jeton vérifié côté serveur.

## Règles intégrées
- Seule la trésorière peut créer une cotisation.
- Montant entier strictement positif, maximum 5 000 000 FCFA.
- Référence de reçu unique (409 en cas de doublon).
- Une membre ne consulte que ses propres cotisations.
- Une membre ne peut pas consulter le journal d'audit.
- Chaque cotisation crée une entrée d'audit.
- Les données en mémoire sont réinitialisées au redémarrage du backend.

## Routes
| Méthode | Route | Accès |
|---|---|---|
| GET | `/api/health` | Public |
| GET | `/api/membres` | Trésorière / Présidente |
| GET | `/api/dashboard` | Tous les profils |
| GET | `/api/cotisations` | Tous (filtrage selon le profil) |
| POST | `/api/cotisations` | Trésorière uniquement |
| GET | `/api/audit` | Trésorière / Présidente |

## Tests
```bash
cd backend
npm test
```

## Architecture
Le backend sépare routes, contrôleurs, services, middlewares, validateurs et stockage. Le store mémoire est isolé afin de faciliter une future migration vers PostgreSQL.
