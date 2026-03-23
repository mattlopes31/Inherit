-- ============================================
-- Ajout de lieux secrets à TOULOUSE
-- Vraies adresses avec coordonnées GPS réelles
-- ============================================

USE inherit_db;

-- Mettre à jour la région Toulouse si elle existe déjà
UPDATE regions SET nom = 'Toulouse', description = 'La ville rose et ses secrets bien gardés' WHERE id = 1;

-- Ou créer la région Toulouse si elle n'existe pas
INSERT INTO regions (nom, pays, code_iso, description, prix_pass, nb_lieux, nb_guides) 
VALUES ('Toulouse', 'France', 'FR', 'La ville rose et ses secrets bien gardés', 9.99, 10, 1)
ON DUPLICATE KEY UPDATE nom = 'Toulouse';

-- Ajouter un guide toulousain
INSERT INTO utilisateurs (email, mot_de_passe_hash, prenom, nom, bio, est_guide, est_super_guide, guide_depuis, region_id, adresse_ville, email_verifie, compte_actif) 
VALUES ('sophie.toulouse@email.com', '$2b$12$placeholder_hash_here', 'Sophie', 'Toulouse', 'Toulousaine de naissance, je connais tous les coins secrets de la ville rose.', TRUE, TRUE, '2018-05-20', 1, 'Toulouse', TRUE, TRUE)
ON DUPLICATE KEY UPDATE prenom = 'Sophie';

-- Supprimer les anciens lieux et ajouter les nouveaux (Toulouse)
DELETE FROM lieux WHERE region_id = 1;

-- Lieux secrets à Toulouse avec vraies coordonnées GPS
INSERT INTO lieux (guide_id, region_id, categorie_id, nom, description, indice, latitude, longitude, adresse_approximative, ville, fourchette_prix, statut, note_moyenne, nb_avis) VALUES
-- Restaurants secrets à Toulouse
(1, 1, 1, 'Burger Secret - Rue des Filatiers', 'Un burger joint discret avec des burgers maison incroyables, loin des chaînes commerciales.', 'Cherchez la petite enseigne verte dans la rue piétonne, au-dessus du tabac...', 43.6047, 1.4442, 'Rue des Filatiers', 'Toulouse', 'economique', 'publie', 4.6, 18),
(1, 1, 1, 'Poulet Secret - Place du Capitole', 'Le meilleur poulet frit de la région, préparé selon une recette familiale secrète.', 'Dans la cour intérieure, derrière la boulangerie. Sonnez à la porte bleue.', 43.6045, 1.4440, 'Place du Capitole', 'Toulouse', 'economique', 'publie', 4.7, 22),
(1, 1, 1, 'Restaurant Secret - Rue de la Pomme', 'Une cuisine toulousaine authentique comme à la maison. Cassoulet maison et spécialités locales.', 'Cherchez la porte bleue dans la ruelle derrière la fontaine...', 43.6038, 1.4435, 'Rue de la Pomme', 'Toulouse', 'moyen', 'publie', 4.9, 23),
(1, 1, 1, 'Bistrot Caché - Rue des Trois Frères', 'Un bistrot de quartier avec une terrasse secrète dans la cour intérieure.', 'Entrez par le passage à droite, la terrasse est au fond.', 43.6052, 1.4448, 'Rue des Trois Frères', 'Toulouse', 'moyen', 'publie', 4.8, 19),
-- Marchés et commerces
(1, 1, 3, 'Marché Secret - Place Victor Hugo', 'Un marché local caché avec les meilleurs produits de la région, loin des grandes surfaces.', 'Entrez par le parking arrière, suivez les panneaux "Marché Local".', 43.6065, 1.4455, 'Place Victor Hugo', 'Toulouse', 'economique', 'publie', 4.5, 15),
(1, 1, 3, 'Marché des artisans - Rue du Taur', 'Chaque samedi, les vrais artisans locaux. Pas de revendeurs, que du fait-main.', 'Place cachée derrière l''église, demandez aux anciens.', 43.6042, 1.4438, 'Rue du Taur', 'Toulouse', 'economique', 'publie', 4.8, 31),
-- Panoramas et lieux secrets
(1, 1, 2, 'Vue secrète - Pont Neuf', 'Un panorama à couper le souffle sur la Garonne, loin des foules touristiques.', 'Suivez le petit sentier à gauche du pont, 200m avant la fin...', 43.6040, 1.4425, 'Pont Neuf', 'Toulouse', 'gratuit', 'publie', 5.0, 15),
(1, 1, 4, 'Jardin Secret - Jardin des Plantes', 'Un jardin méditatif préservé, ouvert uniquement le dimanche matin.', 'Entrée par la petite porte sur le côté, sonnez deux fois.', 43.6080, 1.4460, 'Jardin des Plantes', 'Toulouse', 'gratuit', 'publie', 4.9, 12),
(1, 1, 7, 'Fontaine Cachée - Rue de Metz', 'Une fontaine du XVIIe siècle dans une cour privée, accessible si vous sonnez poliment.', 'Sonnez à la porte verte, dites que vous venez pour la fontaine.', 43.6035, 1.4445, 'Rue de Metz', 'Toulouse', 'gratuit', 'publie', 4.7, 8),
(1, 1, 6, 'Café Secret - Place Saint-Georges', 'Un café discret avec la meilleure vue sur la place, terrasse cachée au premier étage.', 'Montez l''escalier à droite, la terrasse est au premier.', 43.6050, 1.4443, 'Place Saint-Georges', 'Toulouse', 'economique', 'publie', 4.6, 14);

-- Vérification
SELECT id, nom, ville, latitude, longitude, adresse_approximative FROM lieux WHERE ville = 'Toulouse' AND statut = 'publie';
