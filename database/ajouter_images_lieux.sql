-- ============================================
-- Script pour ajouter des images aux lieux
-- ============================================

USE inherit_db;

-- Mettre à jour les lieux avec des images Unsplash appropriées
-- Images pour les restaurants
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop' WHERE nom LIKE '%Burger Secret%';
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop' WHERE nom LIKE '%Poulet Secret%';
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop' WHERE nom LIKE '%Restaurant Secret%' AND ville = 'Toulouse';
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1550966873-2d0d0b6a1d51?w=800&h=600&fit=crop' WHERE nom LIKE '%Bistrot Caché%' AND ville = 'Toulouse';
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop' WHERE nom LIKE '%Restaurant Secret Balma%';
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1550966873-2d0d0b6a1d51?w=800&h=600&fit=crop' WHERE nom LIKE '%Bistrot Caché Balma%';

-- Images pour les marchés
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&h=600&fit=crop' WHERE nom LIKE '%Marché Secret%';
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop' WHERE nom LIKE '%Marché des artisans%';

-- Images pour les panoramas
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=600&fit=crop' WHERE nom LIKE '%Vue secrète%';

-- Images pour les jardins et nature
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop' WHERE nom LIKE '%Jardin Secret%';
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop' WHERE nom LIKE '%Parc Secret%';

-- Images pour les monuments
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=800&h=600&fit=crop' WHERE nom LIKE '%Fontaine Cachée%';

-- Images pour les cafés
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=800&h=600&fit=crop' WHERE nom LIKE '%Café Secret%' AND ville = 'Toulouse';
UPDATE lieux SET image_principale_url = 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=600&fit=crop' WHERE nom LIKE '%Café Secret Balma%';

-- Vérification
SELECT id, nom, image_principale_url FROM lieux WHERE image_principale_url IS NOT NULL;
