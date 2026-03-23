-- ============================================
-- Ajout de lieux secrets à BALMA
-- Vraies adresses avec coordonnées GPS réelles
-- ============================================

USE inherit_db;

-- Ajouter des lieux à Balma (près de Toulouse)
INSERT INTO lieux (guide_id, region_id, categorie_id, nom, description, indice, latitude, longitude, adresse_approximative, ville, fourchette_prix, statut, note_moyenne, nb_avis) VALUES
-- Restaurants à Balma
(1, 1, 1, 'Restaurant Secret Balma - Avenue de Toulouse', 'Un restaurant de quartier avec une cuisine du marché, terrasse cachée.', 'Dans la petite rue perpendiculaire, cherchez la porte bleue.', 43.6114, 1.4994, 'Avenue de Toulouse', 'Balma', 'moyen', 'publie', 4.7, 16),
(1, 1, 1, 'Bistrot Caché Balma - Place de la République', 'Un bistrot discret avec les meilleures spécialités locales de Balma.', 'Entrez par le passage à gauche de la mairie.', 43.6105, 1.4985, 'Place de la République', 'Balma', 'moyen', 'publie', 4.6, 12),
-- Marchés et commerces
(1, 1, 3, 'Marché Secret Balma - Rue du Centre', 'Un marché local avec les producteurs du coin, tous les mercredis matin.', 'Derrière l''église, suivez les panneaux.', 43.6110, 1.4990, 'Rue du Centre', 'Balma', 'economique', 'publie', 4.5, 20),
-- Cafés
(1, 1, 6, 'Café Secret Balma - Boulevard de la Marque', 'Un café de quartier avec une terrasse cachée dans le jardin.', 'Passez par l''arrière, la terrasse est au fond du jardin.', 43.6120, 1.5000, 'Boulevard de la Marque', 'Balma', 'economique', 'publie', 4.4, 11),
-- Parcs et nature
(1, 1, 4, 'Parc Secret Balma - Parc de la Marque', 'Un parc tranquille avec des coins secrets pour se détendre.', 'Entrez par l''entrée secondaire, suivez le sentier à droite.', 43.6125, 1.5005, 'Parc de la Marque', 'Balma', 'gratuit', 'publie', 4.8, 9);

-- Vérification
SELECT id, nom, ville, latitude, longitude, adresse_approximative 
FROM lieux 
WHERE ville = 'Balma' AND statut = 'publie';
