-- ============================================
-- INHERIT - Base de données MySQL
-- L'Héritage Local au creux de la main
-- ============================================
-- Connexion: localhost:3310
-- Utilisateur: inherit
-- Mot de passe: (aucun)
-- ============================================

-- Création de la base de données
DROP DATABASE IF EXISTS inherit_db;
CREATE DATABASE inherit_db
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE inherit_db;

-- ============================================
-- TABLE: regions
-- Régions/Pays disponibles avec Pass Voyageur
-- ============================================
CREATE TABLE regions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    pays VARCHAR(100) NOT NULL,
    code_iso VARCHAR(5),
    description TEXT,
    image_url VARCHAR(500),
    prix_pass DECIMAL(10,2) NOT NULL DEFAULT 9.99,
    devise VARCHAR(3) DEFAULT 'EUR',
    nb_lieux INT DEFAULT 0,
    nb_guides INT DEFAULT 0,
    actif BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_pays (pays),
    INDEX idx_actif (actif)
) ENGINE=InnoDB;

-- ============================================
-- TABLE: utilisateurs
-- Voyageurs et Guides locaux
-- ============================================
CREATE TABLE utilisateurs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    mot_de_passe_hash VARCHAR(255) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    nom VARCHAR(100) NOT NULL,
    avatar_url VARCHAR(500),
    bio TEXT,
    date_naissance DATE,
    telephone VARCHAR(20),
    langue_principale VARCHAR(5) DEFAULT 'fr',
    
    -- Type d'utilisateur
    est_guide BOOLEAN DEFAULT FALSE,
    est_super_guide BOOLEAN DEFAULT FALSE,
    guide_depuis DATE,
    
    -- Localisation (pour les guides)
    region_id INT,
    adresse_ville VARCHAR(100),
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    
    -- Statuts
    email_verifie BOOLEAN DEFAULT FALSE,
    compte_actif BOOLEAN DEFAULT TRUE,
    derniere_connexion TIMESTAMP,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (region_id) REFERENCES regions(id) ON DELETE SET NULL,
    INDEX idx_email (email),
    INDEX idx_guide (est_guide),
    INDEX idx_region (region_id)
) ENGINE=InnoDB;

-- ============================================
-- TABLE: verifications_guide
-- Preuves administratives des guides locaux
-- ============================================
CREATE TABLE verifications_guide (
    id INT AUTO_INCREMENT PRIMARY KEY,
    utilisateur_id INT NOT NULL,
    
    -- Type de document
    type_document ENUM('facture_service', 'bail', 'taxe_habitation', 'attestation_domicile', 'autre') NOT NULL,
    description_document VARCHAR(255),
    
    -- Fichier uploadé
    document_url VARCHAR(500) NOT NULL,
    document_hash VARCHAR(64), -- SHA-256 pour intégrité
    
    -- Validation
    statut ENUM('en_attente', 'valide', 'refuse', 'expire') DEFAULT 'en_attente',
    date_validation TIMESTAMP,
    validateur_id INT,
    motif_refus TEXT,
    
    -- Dates du document
    date_document DATE,
    date_expiration DATE,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id) ON DELETE CASCADE,
    FOREIGN KEY (validateur_id) REFERENCES utilisateurs(id) ON DELETE SET NULL,
    INDEX idx_utilisateur (utilisateur_id),
    INDEX idx_statut (statut)
) ENGINE=InnoDB;

-- ============================================
-- TABLE: pass_voyageur
-- Achats de pass par région/pays
-- ============================================
CREATE TABLE pass_voyageur (
    id INT AUTO_INCREMENT PRIMARY KEY,
    utilisateur_id INT NOT NULL,
    region_id INT NOT NULL,
    
    -- Type de pass
    type_pass ENUM('region', 'pays', 'monde') DEFAULT 'region',
    
    -- Validité
    date_achat TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_debut DATE NOT NULL,
    date_expiration DATE NOT NULL,
    
    -- Paiement
    prix_paye DECIMAL(10,2) NOT NULL,
    devise VARCHAR(3) DEFAULT 'EUR',
    reference_paiement VARCHAR(100),
    methode_paiement ENUM('carte', 'paypal', 'apple_pay', 'google_pay') DEFAULT 'carte',
    
    -- Statut
    actif BOOLEAN DEFAULT TRUE,
    annule BOOLEAN DEFAULT FALSE,
    date_annulation TIMESTAMP NULL,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id) ON DELETE CASCADE,
    FOREIGN KEY (region_id) REFERENCES regions(id) ON DELETE CASCADE,
    INDEX idx_utilisateur (utilisateur_id),
    INDEX idx_region (region_id),
    INDEX idx_actif (actif, date_expiration)
) ENGINE=InnoDB;

-- ============================================
-- TABLE: categories_lieu
-- Types de lieux secrets
-- ============================================
CREATE TABLE categories_lieu (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    nom_en VARCHAR(100),
    icone VARCHAR(50), -- Nom de l'icône ou emoji
    couleur_hex VARCHAR(7) DEFAULT '#A3B18A',
    description TEXT,
    ordre_affichage INT DEFAULT 0,
    actif BOOLEAN DEFAULT TRUE,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================
-- TABLE: lieux
-- Les secrets bien gardés des locaux
-- ============================================
CREATE TABLE lieux (
    id INT AUTO_INCREMENT PRIMARY KEY,
    guide_id INT NOT NULL,
    region_id INT NOT NULL,
    categorie_id INT NOT NULL,
    
    -- Informations de base
    nom VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    indice TEXT, -- L'indice mystérieux du local
    
    -- Localisation (floue pour le concept)
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    adresse_approximative VARCHAR(255), -- Quartier, rue sans numéro
    ville VARCHAR(100),
    code_postal VARCHAR(20),
    
    -- Médias
    image_principale_url VARCHAR(500),
    
    -- Métadonnées
    horaires_ouverture TEXT, -- JSON ou texte libre
    fourchette_prix ENUM('gratuit', 'economique', 'moyen', 'premium', 'luxe'),
    duree_visite_minutes INT,
    accessible_pmr BOOLEAN DEFAULT FALSE,
    
    -- Statuts et modération
    statut ENUM('brouillon', 'en_attente', 'publie', 'masque', 'archive') DEFAULT 'brouillon',
    masque_temporairement BOOLEAN DEFAULT FALSE, -- Protection affluence
    date_masquage TIMESTAMP,
    raison_masquage VARCHAR(255),
    
    -- Statistiques
    nb_vues INT DEFAULT 0,
    nb_visites_confirmees INT DEFAULT 0,
    note_moyenne DECIMAL(3,2) DEFAULT 0,
    nb_avis INT DEFAULT 0,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (guide_id) REFERENCES utilisateurs(id) ON DELETE CASCADE,
    FOREIGN KEY (region_id) REFERENCES regions(id) ON DELETE CASCADE,
    FOREIGN KEY (categorie_id) REFERENCES categories_lieu(id) ON DELETE RESTRICT,
    INDEX idx_guide (guide_id),
    INDEX idx_region (region_id),
    INDEX idx_categorie (categorie_id),
    INDEX idx_statut (statut),
    INDEX idx_coords (latitude, longitude),
    FULLTEXT idx_recherche (nom, description)
) ENGINE=InnoDB;

-- ============================================
-- TABLE: photos_lieu
-- Galerie photos des lieux
-- ============================================
CREATE TABLE photos_lieu (
    id INT AUTO_INCREMENT PRIMARY KEY,
    lieu_id INT NOT NULL,
    utilisateur_id INT NOT NULL, -- Qui a uploadé
    
    url VARCHAR(500) NOT NULL,
    legende VARCHAR(255),
    ordre_affichage INT DEFAULT 0,
    est_principale BOOLEAN DEFAULT FALSE,
    
    -- Modération
    approuvee BOOLEAN DEFAULT FALSE,
    date_approbation TIMESTAMP,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (lieu_id) REFERENCES lieux(id) ON DELETE CASCADE,
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id) ON DELETE CASCADE,
    INDEX idx_lieu (lieu_id)
) ENGINE=InnoDB;

-- ============================================
-- TABLE: itineraires
-- Parcours créés par les guides locaux
-- ============================================
CREATE TABLE itineraires (
    id INT AUTO_INCREMENT PRIMARY KEY,
    guide_id INT NOT NULL,
    region_id INT NOT NULL,
    
    -- Informations
    nom VARCHAR(200) NOT NULL,
    description TEXT,
    
    -- Caractéristiques
    duree_estimee_minutes INT NOT NULL,
    distance_km DECIMAL(5,2),
    difficulte ENUM('facile', 'modere', 'difficile', 'expert') DEFAULT 'facile',
    type_parcours ENUM('balade', 'randonnee', 'velo', 'voiture', 'mixte') DEFAULT 'balade',
    
    -- Image
    image_url VARCHAR(500),
    
    -- Statut
    statut ENUM('brouillon', 'publie', 'archive') DEFAULT 'brouillon',
    
    -- Stats
    nb_completions INT DEFAULT 0,
    note_moyenne DECIMAL(3,2) DEFAULT 0,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (guide_id) REFERENCES utilisateurs(id) ON DELETE CASCADE,
    FOREIGN KEY (region_id) REFERENCES regions(id) ON DELETE CASCADE,
    INDEX idx_guide (guide_id),
    INDEX idx_region (region_id)
) ENGINE=InnoDB;

-- ============================================
-- TABLE: etapes_itineraire
-- Étapes/checkpoints d'un itinéraire
-- ============================================
CREATE TABLE etapes_itineraire (
    id INT AUTO_INCREMENT PRIMARY KEY,
    itineraire_id INT NOT NULL,
    lieu_id INT, -- Peut être NULL si étape libre
    
    ordre INT NOT NULL,
    nom_etape VARCHAR(200), -- Si différent du lieu
    description_etape TEXT,
    indice_etape TEXT,
    
    -- Si pas lié à un lieu existant
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    
    -- Temps entre étapes
    duree_depuis_precedent_minutes INT DEFAULT 0,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (itineraire_id) REFERENCES itineraires(id) ON DELETE CASCADE,
    FOREIGN KEY (lieu_id) REFERENCES lieux(id) ON DELETE SET NULL,
    INDEX idx_itineraire (itineraire_id),
    UNIQUE KEY unique_ordre (itineraire_id, ordre)
) ENGINE=InnoDB;

-- ============================================
-- TABLE: visites
-- Quand un voyageur visite un lieu
-- ============================================
CREATE TABLE visites (
    id INT AUTO_INCREMENT PRIMARY KEY,
    utilisateur_id INT NOT NULL,
    lieu_id INT NOT NULL,
    
    -- Confirmation de visite
    date_visite TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_visite_date DATE, -- Date extraite pour la contrainte UNIQUE
    latitude_arrivee DECIMAL(10, 8),
    longitude_arrivee DECIMAL(11, 8),
    confirmee BOOLEAN DEFAULT FALSE, -- Validée par géoloc
    
    -- Dans le cadre d'un itinéraire ?
    itineraire_id INT,
    etape_id INT,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id) ON DELETE CASCADE,
    FOREIGN KEY (lieu_id) REFERENCES lieux(id) ON DELETE CASCADE,
    FOREIGN KEY (itineraire_id) REFERENCES itineraires(id) ON DELETE SET NULL,
    FOREIGN KEY (etape_id) REFERENCES etapes_itineraire(id) ON DELETE SET NULL,
    INDEX idx_utilisateur (utilisateur_id),
    INDEX idx_lieu (lieu_id),
    UNIQUE KEY unique_visite (utilisateur_id, lieu_id, date_visite_date)
) ENGINE=InnoDB;

-- ============================================
-- TABLE: avis
-- Avis des voyageurs sur les lieux
-- ============================================
CREATE TABLE avis (
    id INT AUTO_INCREMENT PRIMARY KEY,
    utilisateur_id INT NOT NULL,
    lieu_id INT NOT NULL,
    visite_id INT,
    
    -- Évaluation
    note INT NOT NULL CHECK (note >= 1 AND note <= 5),
    commentaire TEXT,
    
    -- Critères détaillés (1-5)
    note_authenticite INT CHECK (note_authenticite >= 1 AND note_authenticite <= 5),
    note_accessibilite INT CHECK (note_accessibilite >= 1 AND note_accessibilite <= 5),
    note_rapport_qualite_prix INT CHECK (note_rapport_qualite_prix >= 1 AND note_rapport_qualite_prix <= 5),
    
    -- Modération
    visible BOOLEAN DEFAULT TRUE,
    signale BOOLEAN DEFAULT FALSE,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id) ON DELETE CASCADE,
    FOREIGN KEY (lieu_id) REFERENCES lieux(id) ON DELETE CASCADE,
    FOREIGN KEY (visite_id) REFERENCES visites(id) ON DELETE SET NULL,
    INDEX idx_lieu (lieu_id),
    UNIQUE KEY unique_avis (utilisateur_id, lieu_id)
) ENGINE=InnoDB;

-- ============================================
-- TABLE: favoris
-- Lieux sauvegardés par les utilisateurs
-- ============================================
CREATE TABLE favoris (
    id INT AUTO_INCREMENT PRIMARY KEY,
    utilisateur_id INT NOT NULL,
    lieu_id INT NOT NULL,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id) ON DELETE CASCADE,
    FOREIGN KEY (lieu_id) REFERENCES lieux(id) ON DELETE CASCADE,
    UNIQUE KEY unique_favori (utilisateur_id, lieu_id)
) ENGINE=InnoDB;

-- ============================================
-- TABLE: abonnements_guide
-- Suivre un guide local
-- ============================================
CREATE TABLE abonnements_guide (
    id INT AUTO_INCREMENT PRIMARY KEY,
    utilisateur_id INT NOT NULL, -- Qui suit
    guide_id INT NOT NULL, -- Qui est suivi
    
    notifications_actives BOOLEAN DEFAULT TRUE,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id) ON DELETE CASCADE,
    FOREIGN KEY (guide_id) REFERENCES utilisateurs(id) ON DELETE CASCADE,
    UNIQUE KEY unique_abonnement (utilisateur_id, guide_id)
) ENGINE=InnoDB;

-- ============================================
-- TABLE: signalements_affluence
-- Signaler qu'un lieu est trop fréquenté
-- ============================================
CREATE TABLE signalements_affluence (
    id INT AUTO_INCREMENT PRIMARY KEY,
    lieu_id INT NOT NULL,
    utilisateur_id INT NOT NULL,
    
    niveau_affluence ENUM('modere', 'eleve', 'sature') NOT NULL,
    commentaire VARCHAR(500),
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (lieu_id) REFERENCES lieux(id) ON DELETE CASCADE,
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id) ON DELETE CASCADE,
    INDEX idx_lieu (lieu_id),
    INDEX idx_recent (created_at)
) ENGINE=InnoDB;

-- ============================================
-- TABLE: notifications
-- Notifications push/in-app
-- ============================================
CREATE TABLE notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    utilisateur_id INT NOT NULL,
    
    type_notification ENUM('nouveau_lieu', 'nouveau_itineraire', 'pass_expire', 'guide_suivi', 'avis_reponse', 'verification', 'systeme') NOT NULL,
    titre VARCHAR(200) NOT NULL,
    message TEXT,
    
    -- Lien vers contenu
    lien_type VARCHAR(50), -- 'lieu', 'itineraire', 'guide', etc.
    lien_id INT,
    
    -- Statut
    lue BOOLEAN DEFAULT FALSE,
    date_lecture TIMESTAMP,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id) ON DELETE CASCADE,
    INDEX idx_utilisateur (utilisateur_id),
    INDEX idx_non_lue (utilisateur_id, lue)
) ENGINE=InnoDB;

-- ============================================
-- DONNÉES DE DÉMONSTRATION
-- ============================================

-- Régions
INSERT INTO regions (nom, pays, code_iso, description, prix_pass, nb_lieux, nb_guides) VALUES
('Toulouse', 'France', 'FR', 'La ville rose et ses secrets bien gardés', 9.99, 89, 12),
('Provence', 'France', 'FR', 'Lavande, calanques et villages perchés', 9.99, 89, 12),
('Île-de-France', 'France', 'FR', 'Paris et ses secrets méconnus', 12.99, 56, 8),
('Toscane', 'Italie', 'IT', 'Collines, vignobles et trattorias cachées', 9.99, 67, 10),
('Andalousie', 'Espagne', 'ES', 'Flamenco, tapas et patios secrets', 9.99, 45, 7),
('Kyoto', 'Japon', 'JP', 'Temples cachés et jardins secrets', 14.99, 34, 5);

-- Catégories de lieux
INSERT INTO categories_lieu (nom, nom_en, icone, couleur_hex, ordre_affichage) VALUES
('Restaurant', 'Restaurant', '🍽', '#A3B18A', 1),
('Panorama', 'Viewpoint', '🌄', '#A3B18A', 2),
('Marché', 'Market', '🛒', '#A3B18A', 3),
('Nature', 'Nature', '🌿', '#A3B18A', 4),
('Artisanat', 'Craft', '🎨', '#A3B18A', 5),
('Café', 'Coffee shop', '☕', '#A3B18A', 6),
('Monument', 'Monument', '🏛', '#A3B18A', 7),
('Bar', 'Bar', '🍷', '#A3B18A', 8);

-- Utilisateur de test (guide)
INSERT INTO utilisateurs (email, mot_de_passe_hash, prenom, nom, bio, est_guide, est_super_guide, guide_depuis, region_id, adresse_ville, email_verifie, compte_actif) VALUES
('sophie.toulouse@email.com', '$2b$12$placeholder_hash_here', 'Sophie', 'Toulouse', 'Toulousaine de naissance, je connais tous les coins secrets de la ville rose. Restaurants cachés, terrasses secrètes, je partage mes adresses préférées.', TRUE, TRUE, '2018-05-20', 1, 'Toulouse', TRUE, TRUE),
('marie.dubois@email.com', '$2b$12$placeholder_hash_here', 'Marie', 'Dubois', 'Née à Aix, j''ai grandi entre les marchés et les calanques. Je partage mes coins préférés avec ceux qui savent prendre le temps.', TRUE, TRUE, '2019-03-15', 2, 'Aix-en-Provence', TRUE, TRUE),
('pierre.martin@email.com', '$2b$12$placeholder_hash_here', 'Pierre', 'Martin', 'Parisien depuis 20 ans, je connais chaque ruelle du Marais.', TRUE, FALSE, '2021-06-01', 3, 'Paris', TRUE, TRUE),
('voyageur.test@email.com', '$2b$12$placeholder_hash_here', 'Jean', 'Voyageur', NULL, FALSE, FALSE, NULL, NULL, NULL, TRUE, TRUE);

-- Lieux de démonstration - TOULOUSE (vraies adresses avec images)
INSERT INTO lieux (guide_id, region_id, categorie_id, nom, description, indice, latitude, longitude, adresse_approximative, ville, fourchette_prix, statut, note_moyenne, nb_avis, image_principale_url) VALUES
-- Restaurants secrets à Toulouse
(1, 1, 1, 'Burger Secret - Rue des Filatiers', 'Un burger joint discret avec des burgers maison incroyables, loin des chaînes commerciales.', 'Cherchez la petite enseigne verte dans la rue piétonne, au-dessus du tabac...', 43.6047, 1.4442, 'Rue des Filatiers', 'Toulouse', 'economique', 'publie', 4.6, 18, 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop'),
(1, 1, 1, 'Poulet Secret - Place du Capitole', 'Le meilleur poulet frit de la région, préparé selon une recette familiale secrète.', 'Dans la cour intérieure, derrière la boulangerie. Sonnez à la porte bleue.', 43.6045, 1.4440, 'Place du Capitole', 'Toulouse', 'economique', 'publie', 4.7, 22, 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop'),
(1, 1, 1, 'Restaurant Secret - Rue de la Pomme', 'Une cuisine toulousaine authentique comme à la maison. Cassoulet maison et spécialités locales.', 'Cherchez la porte bleue dans la ruelle derrière la fontaine...', 43.6038, 1.4435, 'Rue de la Pomme', 'Toulouse', 'moyen', 'publie', 4.9, 23, 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop'),
(1, 1, 1, 'Bistrot Caché - Rue des Trois Frères', 'Un bistrot de quartier avec une terrasse secrète dans la cour intérieure.', 'Entrez par le passage à droite, la terrasse est au fond.', 43.6052, 1.4448, 'Rue des Trois Frères', 'Toulouse', 'moyen', 'publie', 4.8, 19, 'https://images.unsplash.com/photo-1550966873-2d0d0b6a1d51?w=800&h=600&fit=crop'),
-- Marchés et commerces
(1, 1, 3, 'Marché Secret - Place Victor Hugo', 'Un marché local caché avec les meilleurs produits de la région, loin des grandes surfaces.', 'Entrez par le parking arrière, suivez les panneaux "Marché Local".', 43.6065, 1.4455, 'Place Victor Hugo', 'Toulouse', 'economique', 'publie', 4.5, 15, 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&h=600&fit=crop'),
(1, 1, 3, 'Marché des artisans - Rue du Taur', 'Chaque samedi, les vrais artisans locaux. Pas de revendeurs, que du fait-main.', 'Place cachée derrière l''église, demandez aux anciens.', 43.6042, 1.4438, 'Rue du Taur', 'Toulouse', 'economique', 'publie', 4.8, 31, 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop'),
-- Panoramas et lieux secrets
(1, 1, 2, 'Vue secrète - Pont Neuf', 'Un panorama à couper le souffle sur la Garonne, loin des foules touristiques.', 'Suivez le petit sentier à gauche du pont, 200m avant la fin...', 43.6040, 1.4425, 'Pont Neuf', 'Toulouse', 'gratuit', 'publie', 5.0, 15, 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=600&fit=crop'),
(1, 1, 4, 'Jardin Secret - Jardin des Plantes', 'Un jardin méditatif préservé, ouvert uniquement le dimanche matin.', 'Entrée par la petite porte sur le côté, sonnez deux fois.', 43.6080, 1.4460, 'Jardin des Plantes', 'Toulouse', 'gratuit', 'publie', 4.9, 12, 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop'),
(1, 1, 7, 'Fontaine Cachée - Rue de Metz', 'Une fontaine du XVIIe siècle dans une cour privée, accessible si vous sonnez poliment.', 'Sonnez à la porte verte, dites que vous venez pour la fontaine.', 43.6035, 1.4445, 'Rue de Metz', 'Toulouse', 'gratuit', 'publie', 4.7, 8, 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=800&h=600&fit=crop'),
(1, 1, 6, 'Café Secret - Place Saint-Georges', 'Un café discret avec la meilleure vue sur la place, terrasse cachée au premier étage.', 'Montez l''escalier à droite, la terrasse est au premier.', 43.6050, 1.4443, 'Place Saint-Georges', 'Toulouse', 'economique', 'publie', 4.6, 14, 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&h=600&fit=crop'),
-- BALMA - Points secrets
(1, 1, 1, 'Restaurant Secret Balma - Avenue de Toulouse', 'Un restaurant de quartier avec une cuisine du marché, terrasse cachée.', 'Dans la petite rue perpendiculaire, cherchez la porte bleue.', 43.6114, 1.4994, 'Avenue de Toulouse', 'Balma', 'moyen', 'publie', 4.7, 16, 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop'),
(1, 1, 1, 'Bistrot Caché Balma - Place de la République', 'Un bistrot discret avec les meilleures spécialités locales de Balma.', 'Entrez par le passage à gauche de la mairie.', 43.6105, 1.4985, 'Place de la République', 'Balma', 'moyen', 'publie', 4.6, 12, 'https://images.unsplash.com/photo-1550966873-2d0d0b6a1d51?w=800&h=600&fit=crop'),
(1, 1, 3, 'Marché Secret Balma - Rue du Centre', 'Un marché local avec les producteurs du coin, tous les mercredis matin.', 'Derrière l''église, suivez les panneaux.', 43.6110, 1.4990, 'Rue du Centre', 'Balma', 'economique', 'publie', 4.5, 20, 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&h=600&fit=crop'),
(1, 1, 6, 'Café Secret Balma - Boulevard de la Marque', 'Un café de quartier avec une terrasse cachée dans le jardin.', 'Passez par l''arrière, la terrasse est au fond du jardin.', 43.6120, 1.5000, 'Boulevard de la Marque', 'Balma', 'economique', 'publie', 4.4, 11, 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=600&fit=crop'),
(1, 1, 4, 'Parc Secret Balma - Parc de la Marque', 'Un parc tranquille avec des coins secrets pour se détendre.', 'Entrez par l''entrée secondaire, suivez le sentier à droite.', 43.6125, 1.5005, 'Parc de la Marque', 'Balma', 'gratuit', 'publie', 4.8, 9, 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop');

-- Ajouter des images aux lieux existants
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop' WHERE nom LIKE '%Burger Secret%';
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop' WHERE nom LIKE '%Poulet Secret%';
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop' WHERE nom LIKE '%Restaurant Secret%' AND ville = 'Toulouse' AND nom NOT LIKE '%Balma%';
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1550966873-2d0d0b6a1d51?w=800&h=600&fit=crop' WHERE nom LIKE '%Bistrot Caché%' AND ville = 'Toulouse';
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop' WHERE nom LIKE '%Restaurant Secret Balma%';
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1550966873-2d0d0b6a1d51?w=800&h=600&fit=crop' WHERE nom LIKE '%Bistrot Caché Balma%';
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&h=600&fit=crop' WHERE nom LIKE '%Marché Secret%' AND ville = 'Toulouse';
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop' WHERE nom LIKE '%Marché des artisans%';
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&h=600&fit=crop' WHERE nom LIKE '%Marché Secret Balma%';
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=600&fit=crop' WHERE nom LIKE '%Vue secrète%';
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop' WHERE nom LIKE '%Jardin Secret%';
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop' WHERE nom LIKE '%Parc Secret%';
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=800&h=600&fit=crop' WHERE nom LIKE '%Fontaine Cachée%';
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&h=600&fit=crop' WHERE nom LIKE '%Café Secret%' AND ville = 'Toulouse';
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=600&fit=crop' WHERE nom LIKE '%Café Secret Balma%';

-- Itinéraire de démonstration avec images
INSERT INTO itineraires (guide_id, region_id, nom, description, duree_estimee_minutes, distance_km, difficulte, type_parcours, statut, nb_completions, note_moyenne, image_url) VALUES
(1, 1, 'Matinée à Aix', 'Découvrez le vrai Aix-en-Provence en une matinée, loin des circuits touristiques.', 180, 3.5, 'facile', 'balade', 'publie', 45, 4.8, 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=400&fit=crop'),
(1, 1, 'Calanques secrètes', 'Les plus belles calanques accessibles à pied, sans la foule de Cassis.', 360, 8.0, 'modere', 'randonnee', 'publie', 28, 4.9, 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800&h=400&fit=crop');

-- Étapes de l'itinéraire "Matinée à Aix"
INSERT INTO etapes_itineraire (itineraire_id, lieu_id, ordre, description_etape, duree_depuis_precedent_minutes) VALUES
(1, 4, 1, 'Commencez par cette pépite cachée pour vous mettre dans l''ambiance.', 0),
(1, 3, 2, 'Direction le marché pour goûter aux produits locaux.', 15),
(1, 1, 3, 'Pause déjeuner bien méritée chez Mamie Louise.', 20),
(1, 2, 4, 'Terminez par cette vue imprenable pour digérer.', 45),
(1, 5, 5, 'Si vous avez le temps, finissez au jardin pour un moment de calme.', 30);

-- Pass voyageur de test
INSERT INTO pass_voyageur (utilisateur_id, region_id, type_pass, date_debut, date_expiration, prix_paye, reference_paiement) VALUES
(4, 1, 'region', CURDATE(), DATE_ADD(CURDATE(), INTERVAL 1 YEAR), 9.99, 'PAY_TEST_001');

-- Quelques visites de test
INSERT INTO visites (utilisateur_id, lieu_id, date_visite_date, confirmee) VALUES
(4, 1, CURDATE(), TRUE),
(4, 4, CURDATE(), TRUE);

-- Abonnement au guide
INSERT INTO abonnements_guide (utilisateur_id, guide_id) VALUES
(4, 1);

-- ============================================
-- VUES UTILES
-- ============================================

-- Vue: Statistiques des guides
CREATE OR REPLACE VIEW vue_stats_guides AS
SELECT 
    u.id,
    u.prenom,
    u.nom,
    u.est_super_guide,
    r.nom AS region,
    COUNT(DISTINCT l.id) AS nb_lieux,
    COUNT(DISTINCT i.id) AS nb_itineraires,
    COUNT(DISTINCT ag.id) AS nb_abonnes,
    AVG(l.note_moyenne) AS note_moyenne_lieux
FROM utilisateurs u
LEFT JOIN regions r ON u.region_id = r.id
LEFT JOIN lieux l ON l.guide_id = u.id AND l.statut = 'publie'
LEFT JOIN itineraires i ON i.guide_id = u.id AND i.statut = 'publie'
LEFT JOIN abonnements_guide ag ON ag.guide_id = u.id
WHERE u.est_guide = TRUE
GROUP BY u.id;

-- Vue: Lieux avec infos complètes
CREATE OR REPLACE VIEW vue_lieux_complets AS
SELECT 
    l.*,
    u.prenom AS guide_prenom,
    u.nom AS guide_nom,
    u.est_super_guide,
    r.nom AS region_nom,
    c.nom AS categorie_nom,
    c.icone AS categorie_icone
FROM lieux l
JOIN utilisateurs u ON l.guide_id = u.id
JOIN regions r ON l.region_id = r.id
JOIN categories_lieu c ON l.categorie_id = c.id;

-- ============================================
-- PROCÉDURES STOCKÉES
-- ============================================

DELIMITER //

-- Procédure: Vérifier si un utilisateur a un pass valide pour une région
CREATE PROCEDURE verifier_pass_valide(
    IN p_utilisateur_id INT,
    IN p_region_id INT,
    OUT p_valide BOOLEAN
)
BEGIN
    SELECT EXISTS(
        SELECT 1 FROM pass_voyageur
        WHERE utilisateur_id = p_utilisateur_id
        AND region_id = p_region_id
        AND actif = TRUE
        AND annule = FALSE
        AND CURDATE() BETWEEN date_debut AND date_expiration
    ) INTO p_valide;
END //

-- Procédure: Mettre à jour les stats d'un lieu après un avis
CREATE PROCEDURE maj_stats_lieu(IN p_lieu_id INT)
BEGIN
    UPDATE lieux l
    SET 
        note_moyenne = (SELECT AVG(note) FROM avis WHERE lieu_id = p_lieu_id AND visible = TRUE),
        nb_avis = (SELECT COUNT(*) FROM avis WHERE lieu_id = p_lieu_id AND visible = TRUE)
    WHERE l.id = p_lieu_id;
END //

-- Procédure: Masquer automatiquement un lieu si trop de signalements
CREATE PROCEDURE verifier_affluence_lieu(IN p_lieu_id INT)
BEGIN
    DECLARE nb_signalements INT;
    
    SELECT COUNT(*) INTO nb_signalements
    FROM signalements_affluence
    WHERE lieu_id = p_lieu_id
    AND created_at > DATE_SUB(NOW(), INTERVAL 24 HOUR)
    AND niveau_affluence IN ('eleve', 'sature');
    
    IF nb_signalements >= 5 THEN
        UPDATE lieux
        SET masque_temporairement = TRUE,
            date_masquage = NOW(),
            raison_masquage = 'Affluence élevée signalée'
        WHERE id = p_lieu_id;
    END IF;
END //

DELIMITER ;

-- ============================================
-- TRIGGERS
-- ============================================

DELIMITER //

-- Trigger: Après insertion d'un avis, mettre à jour les stats
CREATE TRIGGER after_avis_insert
AFTER INSERT ON avis
FOR EACH ROW
BEGIN
    CALL maj_stats_lieu(NEW.lieu_id);
END //

-- Trigger: Après modification d'un avis
CREATE TRIGGER after_avis_update
AFTER UPDATE ON avis
FOR EACH ROW
BEGIN
    CALL maj_stats_lieu(NEW.lieu_id);
END //

-- Trigger: Après signalement d'affluence
CREATE TRIGGER after_signalement_affluence
AFTER INSERT ON signalements_affluence
FOR EACH ROW
BEGIN
    CALL verifier_affluence_lieu(NEW.lieu_id);
END //

-- Trigger: Incrémenter compteurs région quand nouveau lieu publié
CREATE TRIGGER after_lieu_publie
AFTER UPDATE ON lieux
FOR EACH ROW
BEGIN
    IF NEW.statut = 'publie' AND OLD.statut != 'publie' THEN
        UPDATE regions SET nb_lieux = nb_lieux + 1 WHERE id = NEW.region_id;
    ELSEIF NEW.statut != 'publie' AND OLD.statut = 'publie' THEN
        UPDATE regions SET nb_lieux = nb_lieux - 1 WHERE id = NEW.region_id;
    END IF;
END //

-- Trigger: Remplir automatiquement date_visite_date avant insertion
CREATE TRIGGER before_visite_insert
BEFORE INSERT ON visites
FOR EACH ROW
BEGIN
    IF NEW.date_visite_date IS NULL THEN
        SET NEW.date_visite_date = DATE(NEW.date_visite);
    END IF;
END //

-- Trigger: Remplir automatiquement date_visite_date avant mise à jour
CREATE TRIGGER before_visite_update
BEFORE UPDATE ON visites
FOR EACH ROW
BEGIN
    IF NEW.date_visite_date IS NULL OR NEW.date_visite_date != DATE(NEW.date_visite) THEN
        SET NEW.date_visite_date = DATE(NEW.date_visite);
    END IF;
END //

DELIMITER ;

-- ============================================
-- INDEX SUPPLÉMENTAIRES POUR PERFORMANCES
-- ============================================

CREATE INDEX idx_lieux_region_statut ON lieux(region_id, statut);
CREATE INDEX idx_lieux_guide_statut ON lieux(guide_id, statut);
CREATE INDEX idx_visites_date ON visites(date_visite);
CREATE INDEX idx_pass_expiration ON pass_voyageur(date_expiration);

-- ============================================
-- FIN DU SCRIPT
-- ============================================

SELECT 'Base de données INHERIT créée avec succès !' AS message;
SELECT CONCAT('Tables créées: ', COUNT(*)) AS info FROM information_schema.tables WHERE table_schema = 'inherit_db';
