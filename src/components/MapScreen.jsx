import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Import des couleurs et icônes depuis App.jsx
const colors = {
  sableLune: '#F5F5F0',
  noirCarbone: '#2D2D2A',
  saugePale: '#A3B18A',
  saugeDark: '#8A9A72',
  sableChaud: '#EDE8DC',
  blanc: '#FFFFFF',
};

// Icônes SVG simplifiées pour MapScreen
const Icons = {
  Search: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.35-4.35" />
    </svg>
  ),
  Heart: ({ filled }) => (
    <svg viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  ),
  Plus: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
      <path d="M12 5v14M5 12h14" />
    </svg>
  ),
  Close: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  ),
};

// Fix pour les icônes Leaflet avec Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Composant pour centrer la carte sur la position utilisateur
function CenterMap({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

// Composant pour gérer les clics sur la carte
function MapClickHandler({ onClick }) {
  const map = useMap();
  useEffect(() => {
    const handleClick = (e) => {
      onClick(e);
    };
    map.on('click', handleClick);
    return () => {
      map.off('click', handleClick);
    };
  }, [map, onClick]);
  return null;
}

// Icône personnalisée pour les checkpoints
const createCustomIcon = (color) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        width: 40px;
        height: 40px;
        background-color: ${color};
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
      </div>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
  });
};

// Icône pour la position utilisateur
const userIcon = L.divIcon({
  className: 'user-marker',
  html: `
    <div style="
      width: 16px;
      height: 16px;
      background-color: ${colors.noirCarbone};
      border-radius: 50%;
      border: 3px solid white;
      box-shadow: 0 2px 8px rgba(0,0,0,0.4);
      animation: pulse 2s infinite;
    ">
    </div>
    <style>
      @keyframes pulse {
        0% { box-shadow: 0 0 0 0 rgba(45, 45, 42, 0.7); }
        70% { box-shadow: 0 0 0 10px rgba(45, 45, 42, 0); }
        100% { box-shadow: 0 0 0 0 rgba(45, 45, 42, 0); }
      }
    </style>
  `,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

// Composant Modal simplifié pour ajouter un nouveau lieu
const AddPlaceModal = ({ categories, position, onClose, onSubmit, isSubmitting, onSelectNewPosition, isSelectingPosition }) => {
  const [formData, setFormData] = useState({
    nom: '',
    description: '',
    categorie_nom: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nom || !formData.description || !position) {
      alert('Veuillez remplir le nom et la description');
      return;
    }
    // Si pas de catégorie, utiliser "Lieu secret" par défaut
    const finalData = {
      ...formData,
      categorie_nom: formData.categorie_nom || 'Lieu secret',
      fourchette_prix: 'economique',
    };
    onSubmit(finalData);
  };

  const handlePositionClick = () => {
    if (onSelectNewPosition) {
      onSelectNewPosition(true);
    }
  };

  // Si on est en mode sélection de position, masquer le formulaire
  if (isSelectingPosition) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-[2000]" onClick={onClose}>
      <div 
        className="w-full max-w-md mx-4 bg-white rounded-2xl p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        style={{ backgroundColor: colors.sableLune }}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl" style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
            Nouveau lieu secret
          </h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-opacity-80" style={{ backgroundColor: colors.sableChaud }}>
            <Icons.Close />
          </button>
        </div>

        {position && (
          <button
            type="button"
            onClick={handlePositionClick}
            className="w-full mb-4 p-3 rounded-lg text-center transition-all hover:scale-[1.02] active:scale-[0.98]"
            style={{ 
              backgroundColor: isSelectingPosition ? colors.saugePale : colors.blanc,
              color: isSelectingPosition ? colors.blanc : colors.noirCarbone,
              border: `2px solid ${isSelectingPosition ? colors.saugeDark : 'transparent'}`
            }}
          >
            <p className="text-sm font-medium">
              📍 Position sélectionnée
            </p>
            <p className="text-xs opacity-80 mt-1">
              {isSelectingPosition ? 'Cliquez sur la carte pour choisir une nouvelle position' : 'Cliquez ici pour changer la position'}
            </p>
          </button>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-2 font-medium" style={{ color: colors.noirCarbone, fontFamily: 'system-ui, sans-serif' }}>
              Nom du lieu *
            </label>
            <input
              type="text"
              value={formData.nom}
              onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-opacity-50"
              style={{ 
                backgroundColor: colors.blanc, 
                color: colors.noirCarbone,
                focusRingColor: colors.saugePale
              }}
              placeholder="Ex: Restaurant Secret"
              autoFocus
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-2 font-medium" style={{ color: colors.noirCarbone, fontFamily: 'system-ui, sans-serif' }}>
              Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border-0"
              style={{ backgroundColor: colors.blanc, color: colors.noirCarbone }}
              rows="3"
              placeholder="Décrivez ce lieu secret..."
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-2" style={{ color: colors.noirCarbone, fontFamily: 'system-ui, sans-serif' }}>
              Catégorie (optionnel)
            </label>
            <input
              type="text"
              value={formData.categorie_nom}
              onChange={(e) => setFormData({ ...formData, categorie_nom: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border-0"
              style={{ backgroundColor: colors.blanc, color: colors.noirCarbone }}
              placeholder="Ex: Restaurant, Panorama, Marché..."
            />
            {categories.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {categories.slice(0, 6).map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, categorie_nom: cat.nom })}
                    className="px-3 py-1.5 rounded-full text-xs transition-all hover:scale-105"
                    style={{ backgroundColor: colors.sableChaud, color: colors.noirCarbone }}
                  >
                    {cat.icone} {cat.nom}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-full text-center font-medium transition-all hover:opacity-80"
              style={{ backgroundColor: colors.sableChaud, color: colors.noirCarbone }}
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !position}
              className="flex-1 py-3 rounded-full text-center font-medium transition-all disabled:opacity-50 hover:scale-[1.02]"
              style={{ backgroundColor: colors.saugePale, color: colors.blanc }}
            >
              {isSubmitting ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const MapScreen = ({ onSelectCheckpoint }) => {
  const [checkpoints, setCheckpoints] = useState([]);
  const [selectedPoint, setSelectedPoint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userPosition, setUserPosition] = useState(null); // Sera défini par géolocalisation
  const [mapCenter, setMapCenter] = useState([43.6047, 1.4442]); // Toulouse par défaut
  const [mapZoom, setMapZoom] = useState(14);
  const [locationError, setLocationError] = useState(false);
  const [showAddPlaceModal, setShowAddPlaceModal] = useState(false);
  const [newPlacePosition, setNewPlacePosition] = useState(null);
  const [categories, setCategories] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAddingPlace, setIsAddingPlace] = useState(false); // Mode "ajout de lieu"

  // Récupérer la position de l'utilisateur IMMÉDIATEMENT au chargement
  useEffect(() => {
    if (navigator.geolocation) {
      // Demander la position avec options pour une meilleure précision
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          console.log('📍 Position utilisateur:', latitude, longitude);
          setUserPosition([latitude, longitude]);
          setMapCenter([latitude, longitude]);
          setMapZoom(15); // Zoom plus proche pour la position utilisateur
          setLocationError(false);
        },
        (error) => {
          console.log('❌ Géolocalisation non disponible:', error.message);
          setLocationError(true);
          // Utiliser Toulouse par défaut si géolocalisation échoue
          setUserPosition([43.6047, 1.4442]);
          setMapCenter([43.6047, 1.4442]);
        },
        {
          enableHighAccuracy: true, // Meilleure précision
          timeout: 10000, // Timeout de 10 secondes
          maximumAge: 0 // Ne pas utiliser de position en cache
        }
      );
    } else {
      console.log('❌ Géolocalisation non supportée par le navigateur');
      setLocationError(true);
      setUserPosition([43.6047, 1.4442]);
    }
  }, []);

  // Récupérer les catégories au chargement
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/categories');
        const data = await response.json();
        if (data.success) {
          setCategories(data.categories);
        }
      } catch (error) {
        console.error('Erreur lors de la récupération des catégories:', error);
      }
    };
    fetchCategories();
  }, []);

  // Récupérer les checkpoints depuis l'API (attendre que la position soit disponible)
  useEffect(() => {
    if (!userPosition) return; // Attendre que la géolocalisation soit disponible
    
    const fetchCheckpoints = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `http://localhost:3001/api/checkpoints?lat=${userPosition[0]}&lng=${userPosition[1]}&radius=10`
        );
        const data = await response.json();
        
        if (data.success) {
          setCheckpoints(data.checkpoints);
          console.log(`✅ ${data.checkpoints.length} checkpoints chargés`);
        } else {
          console.error('Erreur lors de la récupération des checkpoints:', data.error);
        }
      } catch (error) {
        console.error('Erreur API:', error);
        // En cas d'erreur, utiliser des données de démonstration
        setCheckpoints([
          { id: 1, name: "Burger Secret - Rue des Filatiers", type: "Restaurant", latitude: 43.6047, longitude: 1.4442, distance: "0.2 km", ville: "Toulouse" },
          { id: 2, name: "Poulet Secret - Place du Capitole", type: "Restaurant", latitude: 43.6045, longitude: 1.4440, distance: "0.1 km", ville: "Toulouse" },
          { id: 3, name: "Marché Secret - Place Victor Hugo", type: "Marché", latitude: 43.6065, longitude: 1.4455, distance: "0.5 km", ville: "Toulouse" },
          { id: 4, name: "Restaurant Secret Balma", type: "Restaurant", latitude: 43.6114, longitude: 1.4994, distance: "2.5 km", ville: "Balma" },
          { id: 5, name: "Café Secret Balma", type: "Café", latitude: 43.6120, longitude: 1.5000, distance: "2.8 km", ville: "Balma" },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchCheckpoints();
  }, [userPosition]);

  const handleMarkerClick = (checkpoint) => {
    if (!isAddingPlace) {
      // Ne sélectionner un checkpoint que si on n'est pas en mode ajout
      setSelectedPoint(checkpoint);
    }
  };

  const handleMapClick = (e) => {
    if (isAddingPlace) {
      // Mode ajout de lieu : ouvrir le modal avec la position cliquée
      setNewPlacePosition([e.latlng.lat, e.latlng.lng]);
      setShowAddPlaceModal(true);
      setIsAddingPlace(false); // Désactiver le mode après le clic
    } else if (showAddPlaceModal) {
      // Si le modal est déjà ouvert, changer la position
      setNewPlacePosition([e.latlng.lat, e.latlng.lng]);
      // Désactiver le mode sélection de position après avoir cliqué
      setIsSelectingNewPosition(false);
    }
  };

  const [isSelectingNewPosition, setIsSelectingNewPosition] = useState(false);

  const handleSelectNewPosition = (active) => {
    setIsSelectingNewPosition(active);
  };

  const handleAddPlace = async (formData) => {
    try {
      setIsSubmitting(true);
      const response = await fetch('http://localhost:3001/api/lieux', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          latitude: newPlacePosition[0],
          longitude: newPlacePosition[1],
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        // Recharger les checkpoints
        const checkpointsResponse = await fetch(
          `http://localhost:3001/api/checkpoints?lat=${userPosition[0]}&lng=${userPosition[1]}&radius=10`
        );
        const checkpointsData = await checkpointsResponse.json();
        if (checkpointsData.success) {
          setCheckpoints(checkpointsData.checkpoints);
        }
        
        // Fermer le modal et réinitialiser
        setShowAddPlaceModal(false);
        setNewPlacePosition(null);
        alert('Lieu ajouté avec succès !');
      } else {
        alert(`Erreur: ${data.error}`);
      }
    } catch (error) {
      console.error('Erreur lors de l\'ajout du lieu:', error);
      alert('Erreur lors de l\'ajout du lieu');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="h-full flex flex-col pb-20" style={{ backgroundColor: colors.sableChaud }}>
      
      {/* Header avec recherche */}
      <div className="px-6 pt-6 pb-4" style={{ backgroundColor: colors.sableLune }}>
        <div className="flex items-center gap-3 px-4 py-3 rounded-full"
             style={{ backgroundColor: colors.blanc }}>
          <span style={{ color: colors.noirCarbone, opacity: 0.4 }}><Icons.Search /></span>
          <input 
            type="text"
            placeholder="Chercher un lieu secret..."
            className="flex-1 bg-transparent outline-none text-sm"
            style={{ color: colors.noirCarbone, fontFamily: 'system-ui, sans-serif' }}
          />
        </div>
      </div>
      
      {/* Zone de carte Leaflet */}
      <div className="flex-1 relative overflow-hidden">
        {loading ? (
          <div className="absolute inset-0 flex items-center justify-center"
               style={{ backgroundColor: colors.sableChaud }}>
            <p className="text-sm opacity-50" style={{ color: colors.noirCarbone }}>
              Chargement de la carte...
            </p>
          </div>
        ) : (
          <MapContainer
            center={mapCenter}
            zoom={mapZoom}
            style={{ height: '100%', width: '100%', zIndex: 1 }}
            zoomControl={true}
            scrollWheelZoom={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            
            <CenterMap center={mapCenter} zoom={mapZoom} />
            <MapClickHandler onClick={handleMapClick} />
            
            {/* Position utilisateur - seulement si disponible */}
            {userPosition && (
              <Marker position={userPosition} icon={userIcon}>
                <Popup>
                  <div style={{ fontFamily: 'system-ui, sans-serif' }}>
                    <strong style={{ color: colors.noirCarbone }}>📍 Votre position</strong>
                    {locationError && (
                      <p style={{ fontSize: '0.75rem', color: colors.noirCarbone, opacity: 0.6, marginTop: '4px' }}>
                        Position par défaut (Toulouse)
                      </p>
                    )}
                  </div>
                </Popup>
              </Marker>
            )}
            
            {/* Marqueur temporaire pour le nouveau lieu */}
            {showAddPlaceModal && newPlacePosition && (
              <Marker position={newPlacePosition} icon={createCustomIcon(colors.saugePale)}>
                <Popup>
                  <div style={{ fontFamily: 'system-ui, sans-serif' }}>
                    <strong style={{ color: colors.noirCarbone }}>📍 Nouveau lieu</strong>
                    <p style={{ fontSize: '0.75rem', color: colors.noirCarbone, opacity: 0.6, marginTop: '4px' }}>
                      Cliquez sur la carte pour changer la position
                    </p>
                  </div>
                </Popup>
              </Marker>
            )}
            
            {/* Checkpoints */}
            {checkpoints.map((checkpoint) => (
              <Marker
                key={checkpoint.id}
                position={[checkpoint.latitude, checkpoint.longitude]}
                icon={createCustomIcon(
                  selectedPoint?.id === checkpoint.id ? colors.saugePale : colors.blanc
                )}
                eventHandlers={{
                  click: () => handleMarkerClick(checkpoint),
                }}
              >
                <Popup>
                  <div style={{ fontFamily: 'system-ui, sans-serif' }}>
                    <h3 style={{ 
                      fontFamily: 'Georgia, serif', 
                      color: colors.noirCarbone,
                      marginBottom: '4px'
                    }}>
                      {checkpoint.name}
                    </h3>
                    <p style={{ 
                      fontSize: '0.875rem', 
                      color: colors.noirCarbone,
                      opacity: 0.6,
                      margin: 0
                    }}>
                      {checkpoint.type} · {checkpoint.distance}
                    </p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        )}
        
        {/* Légende */}
        <div className="absolute top-4 right-4 px-3 py-2 rounded-lg z-[1000]"
             style={{ backgroundColor: colors.blanc, boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
          <p className="text-xs" style={{ color: colors.noirCarbone, fontFamily: 'system-ui, sans-serif' }}>
            {checkpoints.length} secret{checkpoints.length > 1 ? 's' : ''} à découvrir
          </p>
        </div>
        
        {/* Bouton flottant pour ajouter un lieu */}
        <button
          onClick={() => {
            setShowAddPlaceModal(true);
            if (userPosition) {
              setNewPlacePosition(userPosition);
            }
          }}
          className="absolute bottom-24 right-4 w-14 h-14 rounded-full flex items-center justify-center shadow-lg z-[1000] transition-all hover:scale-110 active:scale-95"
          style={{ backgroundColor: colors.saugePale, color: colors.blanc }}
        >
          <Icons.Plus />
        </button>
      </div>
      
      {/* Card du point sélectionné */}
      {selectedPoint && (
        <div className="absolute bottom-20 left-4 right-4 p-5 rounded-2xl shadow-lg z-[1000] animate-slideUp"
             style={{ backgroundColor: colors.blanc }}>
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="text-lg" style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
                {selectedPoint.name}
              </h3>
              <p className="text-sm opacity-50" style={{ color: colors.noirCarbone }}>
                {selectedPoint.type} · {selectedPoint.distance}
                {selectedPoint.ville && ` · ${selectedPoint.ville}`}
              </p>
            </div>
            <button className="p-2 rounded-full" style={{ backgroundColor: colors.sableChaud }}>
              <span style={{ color: colors.noirCarbone, opacity: 0.6 }}><Icons.Heart filled={false} /></span>
            </button>
          </div>
          <button 
            onClick={() => onSelectCheckpoint && onSelectCheckpoint(selectedPoint)}
            className="w-full py-3 rounded-full text-center transition-all hover:scale-[1.02]"
            style={{ backgroundColor: colors.saugePale, color: colors.blanc, fontFamily: 'system-ui, sans-serif', fontSize: '0.875rem' }}>
            Activer la boussole
          </button>
        </div>
      )}
      
      {/* Modal pour ajouter un nouveau lieu */}
      {showAddPlaceModal && (
        <AddPlaceModal
          categories={categories}
          position={newPlacePosition}
          onClose={() => {
            setShowAddPlaceModal(false);
            setNewPlacePosition(null);
            setIsAddingPlace(false);
            setIsSelectingNewPosition(false);
          }}
          onSubmit={handleAddPlace}
          isSubmitting={isSubmitting}
          onSelectNewPosition={handleSelectNewPosition}
          isSelectingPosition={isSelectingNewPosition}
        />
      )}
      
      {/* Indicateur visuel quand on sélectionne une nouvelle position depuis le modal */}
      {isSelectingNewPosition && (
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2 px-6 py-3 rounded-full z-[2000] shadow-lg animate-pulse"
             style={{ backgroundColor: colors.saugePale, color: colors.blanc }}>
          <p className="text-sm font-medium" style={{ fontFamily: 'system-ui, sans-serif' }}>
            👆 Cliquez sur la carte pour choisir une nouvelle position
          </p>
          <button
            onClick={() => setIsSelectingNewPosition(false)}
            className="mt-2 text-xs underline opacity-80"
          >
            Annuler
          </button>
        </div>
      )}
      
      <style>{`
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slideUp { animation: slideUp 0.3s ease-out; }
        
        .leaflet-container {
          background-color: ${colors.sableChaud};
        }
        
        .leaflet-popup-content-wrapper {
          border-radius: 8px;
        }
      `}</style>
    </div>
  );
};

export default MapScreen;
