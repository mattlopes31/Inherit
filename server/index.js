import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Obtenir le répertoire du fichier actuel
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Charger le fichier .env depuis le répertoire server/
dotenv.config({ path: join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 3001;

// Configuration CORS
app.use(cors());
app.use(express.json());

// Configuration de la connexion MySQL
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT) || 3307,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'inherit_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// Afficher la configuration pour debug
console.log('🔧 Configuration MySQL:', {
  host: dbConfig.host,
  port: dbConfig.port,
  user: dbConfig.user,
  database: dbConfig.database
});

// Pool de connexions MySQL
const pool = mysql.createPool(dbConfig);

// Test de connexion
pool.getConnection()
  .then(connection => {
    console.log('✅ Connexion à la base de données MySQL réussie !');
    connection.release();
  })
  .catch(err => {
    console.error('❌ Erreur de connexion à la base de données:', err.message);
    console.log('💡 Assurez-vous que MySQL est démarré et que la base de données existe.');
  });

// ============================================
// ROUTES API
// ============================================

// Route de test
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'API INHERIT fonctionnelle',
    database: 'connectée'
  });
});

// Récupérer tous les lieux d'une région
app.get('/api/lieux', async (req, res) => {
  try {
    const { region_id, statut = 'publie' } = req.query;
    
    let query = `
      SELECT 
        l.id,
        l.nom,
        l.description,
        l.indice,
        l.latitude,
        l.longitude,
        l.adresse_approximative,
        l.ville,
        l.fourchette_prix,
        l.note_moyenne,
        l.nb_avis,
        l.image_principale_url,
        c.nom AS categorie_nom,
        c.icone AS categorie_icone,
        u.prenom AS guide_prenom,
        u.nom AS guide_nom,
        u.est_super_guide,
        r.nom AS region_nom
      FROM lieux l
      JOIN categories_lieu c ON l.categorie_id = c.id
      JOIN utilisateurs u ON l.guide_id = u.id
      JOIN regions r ON l.region_id = r.id
      WHERE l.statut = ?
    `;
    
    const params = [statut];
    
    if (region_id) {
      query += ' AND l.region_id = ?';
      params.push(region_id);
    }
    
    query += ' ORDER BY l.note_moyenne DESC, l.nb_avis DESC';
    
    const [rows] = await pool.execute(query, params);
    
    res.json({
      success: true,
      count: rows.length,
      lieux: rows
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des lieux:', error);
    console.error('Détails:', error.message);
    console.error('Stack:', error.stack);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur lors de la récupération des lieux',
      details: error.message
    });
  }
});

// Récupérer un lieu par ID
app.get('/api/lieux/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const [rows] = await pool.execute(`
      SELECT 
        l.*,
        c.nom AS categorie_nom,
        c.icone AS categorie_icone,
        u.prenom AS guide_prenom,
        u.nom AS guide_nom,
        u.bio AS guide_bio,
        u.est_super_guide,
        r.nom AS region_nom
      FROM lieux l
      JOIN categories_lieu c ON l.categorie_id = c.id
      JOIN utilisateurs u ON l.guide_id = u.id
      JOIN regions r ON l.region_id = r.id
      WHERE l.id = ? AND l.statut = 'publie'
    `, [id]);
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Lieu non trouvé'
      });
    }
    
    res.json({
      success: true,
      lieu: rows[0]
    });
  } catch (error) {
    console.error('Erreur lors de la récupération du lieu:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// Récupérer les checkpoints pour la carte (lieux avec coordonnées)
app.get('/api/checkpoints', async (req, res) => {
  try {
    const { region_id, lat, lng, radius = 10 } = req.query;
    
    let query = `
      SELECT 
        l.id,
        l.nom,
        l.latitude,
        l.longitude,
        l.adresse_approximative,
        l.ville,
        l.indice,
        l.description,
        c.nom AS type,
        c.icone,
        l.note_moyenne,
        (
          6371 * acos(
            cos(radians(?)) * 
            cos(radians(l.latitude)) * 
            cos(radians(l.longitude) - radians(?)) + 
            sin(radians(?)) * 
            sin(radians(l.latitude))
          )
        ) AS distance_km
      FROM lieux l
      JOIN categories_lieu c ON l.categorie_id = c.id
      WHERE l.statut = 'publie'
        AND l.masque_temporairement = FALSE
    `;
    
    const params = [lat || 43.5280, lng || 5.4520, lat || 43.5280];
    
    if (region_id) {
      query += ' AND l.region_id = ?';
      params.push(region_id);
    }
    
    query += ' HAVING distance_km <= ? ORDER BY distance_km ASC LIMIT 50';
    params.push(radius);
    
    const [rows] = await pool.execute(query, params);
    
    res.json({
      success: true,
      count: rows.length,
      checkpoints: rows.map(row => ({
        id: row.id,
        name: row.nom,
        type: row.type,
        latitude: parseFloat(row.latitude),
        longitude: parseFloat(row.longitude),
        distance: `${row.distance_km.toFixed(1)} km`,
        ville: row.ville,
        indice: row.indice,
        description: row.description,
        note: row.note_moyenne
      }))
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des checkpoints:', error);
    console.error('Détails:', error.message);
    console.error('Stack:', error.stack);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur',
      details: error.message
    });
  }
});

// Récupérer les avis d'un lieu
app.get('/api/lieux/:id/avis', async (req, res) => {
  try {
    const { id } = req.params;
    
    const [rows] = await pool.execute(`
      SELECT 
        a.id,
        a.note,
        a.commentaire,
        a.note_authenticite,
        a.note_accessibilite,
        a.note_rapport_qualite_prix,
        a.created_at,
        u.prenom,
        u.nom,
        u.avatar_url
      FROM avis a
      JOIN utilisateurs u ON a.utilisateur_id = u.id
      WHERE a.lieu_id = ? AND a.visible = TRUE
      ORDER BY a.created_at DESC
    `, [id]);
    
    res.json({
      success: true,
      count: rows.length,
      avis: rows
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des avis:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// Récupérer les itinéraires (drifts)
app.get('/api/itineraires', async (req, res) => {
  try {
    const { region_id, statut = 'publie' } = req.query;
    
    let query = `
      SELECT 
        i.id,
        i.nom,
        i.description,
        i.duree_estimee_minutes,
        i.distance_km,
        i.difficulte,
        i.type_parcours,
        i.image_url,
        i.nb_completions,
        i.note_moyenne,
        u.prenom AS guide_prenom,
        u.nom AS guide_nom,
        u.est_super_guide,
        r.nom AS region_nom,
        COUNT(DISTINCT e.id) AS nb_etapes
      FROM itineraires i
      JOIN utilisateurs u ON i.guide_id = u.id
      JOIN regions r ON i.region_id = r.id
      LEFT JOIN etapes_itineraire e ON e.itineraire_id = i.id
      WHERE i.statut = ?
    `;
    
    const params = [statut];
    
    if (region_id) {
      query += ' AND i.region_id = ?';
      params.push(region_id);
    }
    
    query += ' GROUP BY i.id ORDER BY i.note_moyenne DESC, i.nb_completions DESC';
    
    const [rows] = await pool.execute(query, params);
    
    res.json({
      success: true,
      count: rows.length,
      itineraires: rows.map(row => ({
        id: row.id,
        nom: row.nom,
        description: row.description,
        duree_minutes: row.duree_estimee_minutes,
        distance_km: parseFloat(row.distance_km) || 0,
        difficulte: row.difficulte,
        type_parcours: row.type_parcours,
        image_url: row.image_url,
        nb_completions: row.nb_completions,
        note_moyenne: row.note_moyenne,
        guide_prenom: row.guide_prenom,
        guide_nom: row.guide_nom,
        est_super_guide: row.est_super_guide,
        region_nom: row.region_nom,
        nb_etapes: row.nb_etapes
      }))
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des itinéraires:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// Récupérer les régions
app.get('/api/regions', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT 
        id,
        nom,
        pays,
        code_iso,
        description,
        prix_pass,
        devise,
        nb_lieux,
        nb_guides,
        actif
      FROM regions
      WHERE actif = TRUE
      ORDER BY nom ASC
    `);
    
    res.json({
      success: true,
      count: rows.length,
      regions: rows
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des régions:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// Récupérer les guides
app.get('/api/guides', async (req, res) => {
  try {
    const { region_id } = req.query;
    
    let query = `
      SELECT 
        u.id,
        u.prenom,
        u.nom,
        u.bio,
        u.avatar_url,
        u.est_super_guide,
        u.guide_depuis,
        u.adresse_ville,
        r.nom AS region_nom,
        COUNT(DISTINCT l.id) AS nb_lieux,
        COUNT(DISTINCT i.id) AS nb_itineraires,
        COUNT(DISTINCT ag.id) AS nb_abonnes
      FROM utilisateurs u
      LEFT JOIN regions r ON u.region_id = r.id
      LEFT JOIN lieux l ON l.guide_id = u.id AND l.statut = 'publie'
      LEFT JOIN itineraires i ON i.guide_id = u.id AND i.statut = 'publie'
      LEFT JOIN abonnements_guide ag ON ag.guide_id = u.id
      WHERE u.est_guide = TRUE AND u.compte_actif = TRUE
    `;
    
    const params = [];
    
    if (region_id) {
      query += ' AND u.region_id = ?';
      params.push(region_id);
    }
    
    query += ' GROUP BY u.id ORDER BY u.est_super_guide DESC, nb_lieux DESC';
    
    const [rows] = await pool.execute(query, params);
    
    res.json({
      success: true,
      count: rows.length,
      guides: rows
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des guides:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// Récupérer les catégories de lieux
app.get('/api/categories', async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT 
        id,
        nom,
        nom_en,
        icone,
        couleur_hex,
        description,
        ordre_affichage
      FROM categories_lieu
      WHERE actif = TRUE
      ORDER BY ordre_affichage ASC, nom ASC
    `);
    
    res.json({
      success: true,
      count: rows.length,
      categories: rows
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des catégories:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur'
    });
  }
});

// Créer un nouveau lieu
app.post('/api/lieux', async (req, res) => {
  try {
    const {
      guide_id = 1, // Par défaut, utiliser le guide ID 1 (Sophie Toulouse)
      region_id = 1, // Par défaut, région Toulouse
      categorie_id, // ID de catégorie (optionnel si categorie_nom est fourni)
      categorie_nom, // Nom de catégorie (optionnel si categorie_id est fourni)
      nom,
      description,
      indice,
      latitude,
      longitude,
      adresse_approximative,
      ville,
      code_postal,
      image_principale_url,
      fourchette_prix = 'economique',
      statut = 'brouillon' // Nouveau lieu en brouillon par défaut
    } = req.body;
    
    // Validation des champs requis
    if (!nom || !description || !latitude || !longitude) {
      return res.status(400).json({
        success: false,
        error: 'Champs requis manquants: nom, description, latitude, longitude'
      });
    }
    
    // Gérer la catégorie : chercher par ID ou par nom, ou créer si n'existe pas
    let finalCategorieId = categorie_id;
    
    if (!finalCategorieId && categorie_nom) {
      // Chercher la catégorie par nom
      const [existingCategories] = await pool.execute(
        'SELECT id FROM categories_lieu WHERE nom = ? AND actif = TRUE LIMIT 1',
        [categorie_nom.trim()]
      );
      
      if (existingCategories.length > 0) {
        // Catégorie existe déjà, utiliser son ID
        finalCategorieId = existingCategories[0].id;
      } else {
        // Créer une nouvelle catégorie
        const [newCategory] = await pool.execute(`
          INSERT INTO categories_lieu (nom, nom_en, icone, couleur_hex, ordre_affichage, actif)
          VALUES (?, ?, ?, ?, ?, ?)
        `, [
          categorie_nom.trim(),
          categorie_nom.trim(), // Utiliser le même nom pour nom_en
          '📍', // Icône par défaut
          '#A3B18A', // Couleur par défaut
          99, // Ordre élevé pour les nouvelles catégories
          true
        ]);
        finalCategorieId = newCategory.insertId;
      }
    }
    
    // Validation finale : on doit avoir une catégorie
    if (!finalCategorieId) {
      return res.status(400).json({
        success: false,
        error: 'Catégorie requise : fournissez categorie_id ou categorie_nom'
      });
    }
    
    const [result] = await pool.execute(`
      INSERT INTO lieux (
        guide_id,
        region_id,
        categorie_id,
        nom,
        description,
        indice,
        latitude,
        longitude,
        adresse_approximative,
        ville,
        code_postal,
        image_principale_url,
        fourchette_prix,
        statut
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      guide_id,
      region_id,
      finalCategorieId,
      nom,
      description,
      indice || null,
      latitude,
      longitude,
      adresse_approximative || null,
      ville || null,
      code_postal || null,
      image_principale_url || null,
      fourchette_prix,
      statut
    ]);
    
    // Récupérer le lieu créé avec toutes ses informations
    const [newLieu] = await pool.execute(`
      SELECT 
        l.*,
        c.nom AS categorie_nom,
        c.icone AS categorie_icone,
        u.prenom AS guide_prenom,
        u.nom AS guide_nom,
        r.nom AS region_nom
      FROM lieux l
      JOIN categories_lieu c ON l.categorie_id = c.id
      JOIN utilisateurs u ON l.guide_id = u.id
      JOIN regions r ON l.region_id = r.id
      WHERE l.id = ?
    `, [result.insertId]);
    
    res.status(201).json({
      success: true,
      message: 'Lieu créé avec succès',
      lieu: newLieu[0]
    });
  } catch (error) {
    console.error('Erreur lors de la création du lieu:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur serveur',
      details: error.message
    });
  }
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur API INHERIT démarré sur http://localhost:${PORT}`);
  console.log(`📊 Base de données: ${dbConfig.host}:${dbConfig.port}/${dbConfig.database}`);
});
