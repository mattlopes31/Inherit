-- ============================================
-- Ajout de lieux secrets supplémentaires
-- Burger King, KFC, Auchan
-- ============================================

USE inherit_db;

-- Ajouter Burger King (Aix-en-Provence)
INSERT INTO lieux (guide_id, region_id, categorie_id, nom, description, indice, latitude, longitude, adresse_approximative, ville, fourchette_prix, statut, note_moyenne, nb_avis) VALUES
(1, 1, 1, 'Burger Secret', 'Un burger joint discret avec des burgers maison incroyables, loin des chaînes commerciales.', 'Cherchez la petite enseigne verte dans la rue piétonne, au-dessus du tabac...', 43.5290, 5.4490, 'Rue piétonne', 'Aix-en-Provence', 'economique', 'publie', 4.6, 18);

-- Ajouter KFC (version secrète)
INSERT INTO lieux (guide_id, region_id, categorie_id, nom, description, indice, latitude, longitude, adresse_approximative, ville, fourchette_prix, statut, note_moyenne, nb_avis) VALUES
(1, 1, 1, 'Poulet Secret', 'Le meilleur poulet frit de la région, préparé selon une recette familiale secrète.', 'Dans la cour intérieure, derrière la boulangerie. Sonnez à la porte bleue.', 43.5260, 5.4550, 'Cour intérieure', 'Aix-en-Provence', 'economique', 'publie', 4.7, 22);

-- Ajouter Auchan (version secrète - marché local)
INSERT INTO lieux (guide_id, region_id, categorie_id, nom, description, indice, latitude, longitude, adresse_approximative, ville, fourchette_prix, statut, note_moyenne, nb_avis) VALUES
(1, 1, 3, 'Marché Secret d\'Auchan', 'Un marché local caché avec les meilleurs produits de la région, loin des grandes surfaces.', 'Entrez par le parking arrière, suivez les panneaux "Marché Local".', 43.5310, 5.4440, 'Zone commerciale', 'Aix-en-Provence', 'economique', 'publie', 4.5, 15);

-- Vérification
SELECT id, nom, ville, latitude, longitude FROM lieux WHERE nom LIKE '%Secret%' OR nom LIKE '%Burger%' OR nom LIKE '%Poulet%' OR nom LIKE '%Auchan%';
