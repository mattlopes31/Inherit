# INHERIT - L'Héritage Local

> **L'Héritage Local au creux de la main**

Une application mobile pour découvrir les secrets bien gardés des locaux, guidée par une boussole mystérieuse et des indices authentiques.

## 🎯 Concept

**INHERIT** est un mélange entre **TripAdvisor** et **Waze**, dédié à l'exclusivité et à l'authenticité. L'application met en relation des voyageurs exigeants avec les secrets bien gardés de locaux et d'expatriés vérifiés.

### Positionnement

- **TripAdvisor** : Pour la découverte et les avis de lieux
- **Waze** : Pour la navigation guidée et intuitive  
- **INHERIT** : Pour l'authenticité, l'exclusivité et l'immersion locale

### Cible

- Voyageurs exigeants cherchant l'immersion authentique
- Expatriés souhaitant découvrir leur nouvelle région
- Amoureux des lieux peu connus qui fuient les pièges à touristes

### Fonctionnalités principales

- 🧭 **Boussole visuelle** : Navigation guidée par direction et distance avec retour haptique
- 🗺️ **Navigation floue** : Carte simplifiée avec checkpoints, pas de route stricte pour encourager l'exploration
- ✅ **Validation stricte** : Preuve administrative (facture, bail) pour garantir l'authenticité des guides
- 🎫 **Pass Voyageur** : Accès payant premium par région/pays (pas de freemium)
- 🛡️ **Protection des lieux** : Masquage temporaire si sur-fréquentation pour préserver l'authenticité
- 📍 **Itinéraires locaux** : Seuls les guides vérifiés peuvent créer des parcours
- ⭐ **Système de notation** : Avis et recommandations pour garantir la qualité

## 🚀 Installation

### Prérequis

- Node.js 18+ et npm
- MySQL 8.0+ (ou MariaDB)
- Git

### 1. Cloner le projet

```bash
git clone <url-du-repo>
cd Inherit
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Configuration de la base de données

#### Option A : MySQL local (port 3306)

**Linux/Mac/Git Bash :**
```bash
mysql -u root -p < database/inherit_db.sql
```

**Windows PowerShell :**
```powershell
Get-Content database\inherit_db.sql | mysql -u root -p
```

#### Option B : MySQL sur port 3310 (comme spécifié)

Si votre MySQL est sur le port 3310, modifiez la connexion dans votre backend :

```sql
-- Connexion: localhost:3310
-- Utilisateur: inherit
-- Mot de passe: (aucun)
```

Pour créer l'utilisateur MySQL :

```sql
CREATE USER 'inherit'@'localhost' IDENTIFIED BY '';
GRANT ALL PRIVILEGES ON inherit_db.* TO 'inherit'@'localhost';
FLUSH PRIVILEGES;
```

Puis importez le script :

**Linux/Mac/Git Bash :**
```bash
mysql -u inherit -h localhost -P 3310 < database/inherit_db.sql
```

**Windows PowerShell :**
```powershell
Get-Content database\inherit_db.sql | mysql -u inherit -h localhost -P 3310
```

> 💡 **Note Windows** : Consultez [GUIDE_WINDOWS.md](./GUIDE_WINDOWS.md) pour toutes les commandes PowerShell.

### 4. Configurer le backend

Créez un fichier `.env` dans le dossier `server/` (ou copiez `server/.env.example`) :

**Linux/Mac/Git Bash :**
```bash
cp server/.env.example server/.env
```

**Windows PowerShell :**
```powershell
Copy-Item server\.env.example server\.env
```

Si le fichier `.env.example` n'existe pas, créez `server/.env` manuellement avec ce contenu :

```env
DB_HOST=localhost
DB_PORT=3310
DB_USER=inherit
DB_PASSWORD=
DB_NAME=inherit_db
PORT=3001
```

Modifiez les paramètres de connexion MySQL si nécessaire dans `server/.env`.

### 5. Lancer l'application

#### Option A : Lancer frontend et backend séparément

**Terminal 1 - Backend API :**
```bash
npm run dev:server
```

**Terminal 2 - Frontend React :**
```bash
npm run dev
```

#### Option B : Lancer les deux en même temps

```bash
npm run dev:all
```

L'application sera accessible sur :
- **Frontend** : `http://localhost:5173`
- **Backend API** : `http://localhost:3001`

## 📁 Structure du projet

```
Inherit/
├── src/
│   ├── App.jsx              # Composant principal avec tous les écrans
│   ├── components/
│   │   └── MapScreen.jsx    # Composant carte avec Leaflet
│   ├── main.jsx             # Point d'entrée React
│   └── index.css            # Styles globaux et Tailwind
├── server/
│   ├── index.js             # Serveur Express et API
│   ├── .env                  # Configuration (à créer)
│   └── .env.example         # Exemple de configuration
├── database/
│   └── inherit_db.sql       # Script SQL complet de la base de données
├── index.html               # HTML principal
├── package.json             # Dépendances et scripts
├── vite.config.js           # Configuration Vite (avec proxy API)
├── tailwind.config.js       # Configuration Tailwind CSS
├── postcss.config.js        # Configuration PostCSS
└── README.md                # Ce fichier
```

## 🎨 Design System

### Palette de couleurs

| Rôle | Couleur | Code HEX | Proportion |
|------|---------|----------|------------|
| Dominante | Sable de Lune | `#F5F5F0` | 60% |
| Secondaire | Noir de Carbone | `#2D2D2A` | 30% |
| Accent | Sauge Pâle (Vert) | `#A3B18A` | 10% |

**Couleurs supplémentaires** :
- **Sauge Dark** (`#8A9A72`) : Variante de l'accent
- **Sable Chaud** (`#EDE8DC`) : Fond secondaire
- **Blanc** (`#FFFFFF`) : Éléments sur fond coloré

### Typographie

- **Titres** : Georgia, serif - Esprit guide papier, authentique
- **Corps** : system-ui, sans-serif - Données techniques, moderne

### Principes de Design

- **Minimalisme** : Interface épurée mettant l'accent sur l'essentiel
- **Authenticité** : Design qui respire la confiance et la qualité
- **Exclusivité** : Esthétique premium sans être prétentieuse

## 🗄️ Base de données

### Tables principales

- `regions` : Régions/pays disponibles
- `utilisateurs` : Voyageurs et guides locaux
- `verifications_guide` : Preuves d'identité des guides
- `pass_voyageur` : Abonnements par région
- `lieux` : Les secrets partagés
- `itineraires` : Parcours créés par les guides
- `visites` : Historique des visites
- `avis` : Évaluations des lieux
- `favoris` : Lieux sauvegardés
- `abonnements_guide` : Suivi des guides
- `signalements_affluence` : Protection contre la sur-fréquentation
- `notifications` : Notifications in-app

### Vues utiles

- `vue_stats_guides` : Statistiques des guides
- `vue_lieux_complets` : Lieux avec toutes les infos

### Procédures stockées

- `verifier_pass_valide` : Vérifier l'accès d'un utilisateur
- `maj_stats_lieu` : Mettre à jour les stats après un avis
- `verifier_affluence_lieu` : Masquer automatiquement si trop fréquenté

## 📱 Écrans de l'application

### 1. Splash Screen
Écran d'accueil avec logo et animation d'entrée.

### 2. Boussole (Écran principal)
- Boussole interactive avec animation de direction
- Distance au lieu secret en temps réel
- Retour haptique visuel (pulsation)
- Indice du guide local pour trouver le lieu
- Bouton "Je suis arrivé(e)" pour confirmer la visite

### 3. Carte (Navigation Floue)
- Vue d'ensemble stylisée avec checkpoints uniquement
- Pas de tracé de route strict pour encourager l'exploration
- Recherche de lieux secrets
- Sélection de checkpoint pour activer la boussole
- Position utilisateur avec animation

### 4. Découvrir
- Catégories de lieux
- Collections par région
- Recherche globale

### 5. Profil Guide
- Informations du guide
- Lieux partagés
- Itinéraires créés
- Statistiques

## 🛠️ Technologies utilisées

- **React 18** : Framework UI
- **Vite** : Build tool et dev server
- **Tailwind CSS** : Framework CSS utilitaire
- **MySQL** : Base de données relationnelle

## 📝 Scripts disponibles

```bash
npm run dev          # Lancer le serveur de développement (frontend uniquement)
npm run dev:server   # Lancer le serveur backend API
npm run dev:all      # Lancer frontend et backend simultanément
npm run build        # Build de production
npm run preview      # Prévisualiser le build de production
npm run lint         # Linter le code
```

## 🗺️ Carte Interactive

L'application utilise **Leaflet** pour afficher une vraie carte OpenStreetMap avec :
- ✅ Géolocalisation de l'utilisateur
- ✅ Marqueurs pour les lieux secrets (checkpoints)
- ✅ Popups avec informations des lieux
- ✅ Calcul de distance en temps réel
- ✅ Connexion à la base de données MySQL pour récupérer les lieux

## 🔌 API Backend

Le serveur Express expose les endpoints suivants :

- `GET /api/health` - Test de santé de l'API
- `GET /api/lieux` - Récupérer tous les lieux (optionnel: `?region_id=1`)
- `GET /api/lieux/:id` - Récupérer un lieu spécifique
- `GET /api/checkpoints` - Récupérer les checkpoints pour la carte (optionnel: `?lat=43.5280&lng=5.4520&radius=20`)
- `GET /api/regions` - Récupérer toutes les régions
- `GET /api/guides` - Récupérer les guides (optionnel: `?region_id=1`)

## 🔐 Sécurité & Validation

### Validation des Guides

Système de preuve administrative strict pour garantir que le guide habite réellement la région :

- ✅ Facture de service (électricité, eau, internet)
- ✅ Bail de location ou acte de propriété
- ✅ Taxe d'habitation
- ✅ Attestation de domicile
- ✅ Autres documents administratifs

**Objectif** : Assurer que seuls les vrais locaux partagent leurs secrets.

### Protection des Données

- Les mots de passe doivent être hashés (bcrypt recommandé)
- Les documents de vérification sont stockés de manière sécurisée
- Les adresses exactes ne sont jamais révélées avant l'arrivée
- Les lieux peuvent être masqués temporairement en cas d'affluence

## 💰 Modèle Économique

### Pas de Freemium

- **Accès payant exclusif** par région ou pays via le **Pass Voyageur**
- Positionnement premium justifié par :
  - La qualité des lieux authentiques
  - L'économie réalisée en évitant les pièges à touristes
  - L'exclusivité des secrets partagés

### Structure tarifaire

- Pass par région : ~9.99€ - 14.99€
- Pass par pays : Tarif dégressif
- Pass Monde : Accès global (futur)

## 🚧 Prochaines étapes

- [ ] Backend API (Node.js/Express ou autre)
- [ ] Authentification utilisateur
- [ ] Intégration géolocalisation réelle avec retour haptique
- [ ] Système de paiement pour les Pass Voyageur
- [ ] Upload de photos et documents de vérification
- [ ] Notifications push
- [ ] Version mobile native (React Native)
- [ ] Système de masquage automatique des lieux sur-fréquentés

## 📚 Documentation Complémentaire

- **[VISION.md](./VISION.md)** : Vision et stratégie produit détaillée
- **[MODELE_ECONOMIQUE.md](./MODELE_ECONOMIQUE.md)** : Modèle économique et tarification

## 📄 Licence

Ce projet est un prototype. Tous droits réservés.

## 👥 Auteur

Développé avec ❤️ pour préserver l'authenticité des lieux locaux.

---

**INHERIT** - *L'Héritage Local au creux de la main*

*Un mélange entre TripAdvisor et Waze, dédié à l'exclusivité et à l'authenticité.*
