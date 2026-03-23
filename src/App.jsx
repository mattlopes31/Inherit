import React, { useState, useEffect } from 'react';
import MapScreen from './components/MapScreen';

// ============================================
// INHERIT - Prototype UI/UX
// L'Héritage Local au creux de la main
// ============================================
// 
// Vision : Mélange entre TripAdvisor et Waze, dédié à l'exclusivité
// et à l'authenticité. Mise en relation de voyageurs exigeants avec
// les secrets bien gardés de locaux et d'expatriés vérifiés.
//
// Modèle : Pas de freemium. Accès payant premium par région/pays
// via le Pass Voyageur. Positionnement justifié par la qualité et
// l'économie réalisée en évitant les pièges à touristes.
//
// Navigation : Carte floue avec checkpoints uniquement, pas de route
// stricte. Boussole visuelle avec direction, distance et retour haptique.
// ============================================

export const colors = {
  sableLune: '#F5F5F0',
  noirCarbone: '#2D2D2A',
  saugePale: '#A3B18A',
  saugeDark: '#8A9A72',
  sableChaud: '#EDE8DC',
  blanc: '#FFFFFF',
};

// Icônes SVG personnalisées
export const Icons = {
  Compass: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
      <circle cx="12" cy="12" r="10" />
      <polygon points="12,2 14.5,9.5 22,12 14.5,14.5 12,22 9.5,14.5 2,12 9.5,9.5" fill="currentColor" opacity="0.2" />
      <polygon points="12,6 13,10.5 17,12 13,13.5 12,18 11,13.5 7,12 11,10.5" fill="currentColor" />
    </svg>
  ),
  Map: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
      <path d="M3 7l6-3 6 3 6-3v14l-6 3-6-3-6 3V7z" />
      <path d="M9 4v14M15 7v14" />
    </svg>
  ),
  User: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
    </svg>
  ),
  Search: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.35-4.35" />
    </svg>
  ),
  Star: ({ filled }) => (
    <svg viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
      <polygon points="12,2 15,9 22,9 16.5,14 18.5,21 12,17 5.5,21 7.5,14 2,9 9,9" />
    </svg>
  ),
  Verified: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M12 2L14.4 4.4L17.6 3.6L18.4 6.8L21.6 7.6L20.8 10.8L23.2 13.2L20.8 15.6L21.6 18.8L18.4 19.6L17.6 22.8L14.4 22L12 24.4L9.6 22L6.4 22.8L5.6 19.6L2.4 18.8L3.2 15.6L0.8 13.2L3.2 10.8L2.4 7.6L5.6 6.8L6.4 3.6L9.6 4.4L12 2Z" />
      <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2" fill="none" />
    </svg>
  ),
  Location: () => (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
    </svg>
  ),
  Route: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
      <circle cx="6" cy="6" r="3" />
      <circle cx="18" cy="18" r="3" />
      <path d="M6 9v2c0 2 2 4 6 4s6-2 6-4V9" strokeDasharray="2 2" />
    </svg>
  ),
  Back: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  ),
  Heart: ({ filled }) => (
    <svg viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  ),
  Shield: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  Drifts: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
      <path d="M3 12l4-4 4 4 4-4 4 4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="3" cy="12" r="2" fill="currentColor" />
      <circle cx="11" cy="12" r="2" fill="currentColor" />
      <circle cx="19" cy="12" r="2" fill="currentColor" />
      <path d="M3 8v8M11 8v8M19 8v8" strokeWidth="1" opacity="0.3" />
    </svg>
  ),
  Saved: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-6 h-6">
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  ),
};

// ============================================
// Écran Splash / Onboarding
// ============================================
const SplashScreen = ({ onEnter }) => {
  const [loaded, setLoaded] = useState(false);
  
  useEffect(() => {
    setTimeout(() => setLoaded(true), 300);
  }, []);
  
  return (
    <div className="h-full flex flex-col items-center justify-center relative overflow-hidden"
         style={{ background: `linear-gradient(180deg, ${colors.sableLune} 0%, ${colors.sableChaud} 100%)` }}>
      
      {/* Texture de fond */}
      <div className="absolute inset-0 opacity-30"
           style={{
             backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
           }} />
      
      {/* Logo et titre */}
      <div className={`flex flex-col items-center transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        
        {/* Symbole de boussole stylisé */}
        <div className="relative w-32 h-32 mb-8">
          <div className="absolute inset-0 rounded-full border-2 opacity-20"
               style={{ borderColor: colors.noirCarbone }} />
          <div className="absolute inset-2 rounded-full border opacity-30"
               style={{ borderColor: colors.noirCarbone }} />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-1 h-16 rounded-full transform -rotate-12"
                 style={{ background: `linear-gradient(180deg, ${colors.saugePale} 0%, ${colors.noirCarbone} 100%)` }} />
          </div>
          <div className="absolute top-1/2 left-1/2 w-3 h-3 rounded-full transform -translate-x-1/2 -translate-y-1/2"
               style={{ backgroundColor: colors.noirCarbone }} />
          
          {/* Points cardinaux discrets */}
          <span className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1 text-xs font-light"
                style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>N</span>
          <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1 text-xs font-light opacity-40"
                style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>S</span>
        </div>
        
        {/* Nom de l'app */}
        <h1 className="text-4xl tracking-widest mb-2"
            style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif', fontWeight: 400 }}>
          INHERIT
        </h1>
        <p className="text-sm tracking-wider opacity-60 mb-2"
           style={{ color: colors.noirCarbone, fontFamily: 'system-ui, sans-serif' }}>
          L'Héritage Local
        </p>
        <p className="text-xs tracking-wide opacity-40 italic"
           style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
          au creux de la main
        </p>
      </div>
      
      {/* Bouton d'entrée */}
      <button 
        onClick={onEnter}
        className={`absolute bottom-16 px-12 py-4 rounded-full transition-all duration-700 hover:scale-105 active:scale-95 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        style={{ 
          backgroundColor: colors.noirCarbone, 
          color: colors.sableLune,
          fontFamily: 'system-ui, sans-serif',
          fontSize: '0.875rem',
          letterSpacing: '0.1em',
          transitionDelay: '300ms'
        }}>
        EXPLORER
      </button>
      
      {/* Indicateur premium */}
      <div className={`absolute bottom-6 flex items-center gap-2 transition-all duration-700 ${loaded ? 'opacity-40' : 'opacity-0'}`}
           style={{ transitionDelay: '500ms' }}>
        <Icons.Shield />
        <span className="text-xs tracking-wide" style={{ color: colors.noirCarbone, fontFamily: 'system-ui, sans-serif' }}>
          Pass Voyageur requis
        </span>
      </div>
    </div>
  );
};

// ============================================
// Barre de navigation inférieure
// ============================================
const BottomNav = ({ active, onChange }) => {
  const items = [
    { id: 'explore', icon: Icons.Compass, label: 'Explore' },
    { id: 'drifts', icon: Icons.Drifts, label: 'Drifts' },
    { id: 'map', icon: Icons.Map, label: 'Map' },
    { id: 'saved', icon: Icons.Saved, label: 'Saved' },
    { id: 'profile', icon: Icons.User, label: 'Profile' },
  ];
  
  return (
    <div className="absolute bottom-0 left-0 right-0 flex justify-around items-center py-3 px-4 z-[1000]"
         style={{ backgroundColor: colors.blanc, borderTop: `1px solid ${colors.sableChaud}` }}>
      {items.map(item => {
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className="flex flex-col items-center gap-1 transition-all duration-300"
            style={{ 
              color: colors.noirCarbone,
              opacity: isActive ? 1 : 0.4 
            }}>
            <div className="relative flex items-center justify-center">
              {isActive ? (
                <div className="rounded-full p-2"
                     style={{ backgroundColor: colors.noirCarbone }}>
                  <div style={{ color: colors.blanc }}>
                    <item.icon />
                  </div>
                </div>
              ) : (
                <div style={{ color: 'currentColor' }}>
                  <item.icon />
                </div>
              )}
            </div>
            <span className={`text-xs ${isActive ? 'font-medium' : ''}`} 
                  style={{ 
                    fontFamily: 'system-ui, sans-serif',
                    color: colors.noirCarbone,
                    opacity: isActive ? 1 : 0.6
                  }}>
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};

// Fonction pour calculer la distance entre deux points GPS (formule de Haversine)
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Rayon de la Terre en km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Fonction pour calculer l'angle (bearing) entre deux points GPS
const calculateBearing = (lat1, lon1, lat2, lon2) => {
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const lat1Rad = lat1 * Math.PI / 180;
  const lat2Rad = lat2 * Math.PI / 180;
  
  const y = Math.sin(dLon) * Math.cos(lat2Rad);
  const x = Math.cos(lat1Rad) * Math.sin(lat2Rad) - 
            Math.sin(lat1Rad) * Math.cos(lat2Rad) * Math.cos(dLon);
  
  let bearing = Math.atan2(y, x) * 180 / Math.PI;
  bearing = (bearing + 360) % 360; // Normaliser entre 0 et 360
  return bearing;
};

// ============================================
// Modal de Détails d'un Lieu
// ============================================
const PlaceDetailModal = ({ place, onClose, onStartDrift }) => {
  const [avis, setAvis] = useState([]);
  const [loadingAvis, setLoadingAvis] = useState(true);
  
  useEffect(() => {
    if (!place?.id) return;
    
    const fetchAvis = async () => {
      try {
        setLoadingAvis(true);
        const response = await fetch(`http://localhost:3001/api/lieux/${place.id}/avis`);
        const data = await response.json();
        if (data.success) {
          setAvis(data.avis);
        }
      } catch (error) {
        console.error('Erreur lors de la récupération des avis:', error);
      } finally {
        setLoadingAvis(false);
      }
    };
    
    fetchAvis();
  }, [place]);
  
  if (!place) return null;
  
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' });
  };
  
  return (
    <div className="fixed inset-0 z-[2000] flex items-end" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} onClick={onClose}>
      <div className="w-full max-w-md mx-auto bg-white rounded-t-3xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        {/* Header avec bouton retour */}
        <div className="sticky top-0 bg-white px-6 pt-4 pb-2 flex items-center gap-3 border-b" style={{ borderColor: colors.sableChaud }}>
          <button onClick={onClose} className="p-2">
            <Icons.Back />
          </button>
          <span className="text-sm" style={{ color: colors.noirCarbone }}>Retour à la carte</span>
        </div>
        
        {/* Image du lieu */}
        <div className="relative w-full h-64" style={{ backgroundColor: colors.sableChaud }}>
          {place.image_principale_url ? (
            <img src={place.image_principale_url} alt={place.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-6xl">{place.categorie_icone || '📍'}</span>
            </div>
          )}
          {/* Badge distance */}
          {place.distance && (
            <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full" style={{ backgroundColor: colors.noirCarbone, color: colors.blanc }}>
              <span className="text-xs">{place.distance}</span>
            </div>
          )}
          {/* Bouton favori */}
          <button className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: colors.blanc }}>
            <Icons.Heart filled={false} />
          </button>
        </div>
        
        {/* Informations principales */}
        <div className="px-6 pt-4 pb-2">
          <div className="flex items-start justify-between mb-2">
            <h1 className="text-2xl flex-1" style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
              {place.nom || place.name}
            </h1>
            {place.categorie_icone && (
              <div className="w-10 h-10 rounded-full flex items-center justify-center ml-2" style={{ backgroundColor: colors.saugePale + '20' }}>
                <span className="text-xl">{place.categorie_icone}</span>
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-4 text-sm mb-4" style={{ color: colors.noirCarbone, opacity: 0.6 }}>
            <div className="flex items-center gap-1">
              <Icons.Location />
              <span>{place.adresse_approximative || place.ville || 'Localisation secrète'}</span>
            </div>
            {place.horaires_ouverture && (
              <div className="flex items-center gap-1">
                <span>🕐</span>
                <span>{place.horaires_ouverture}</span>
              </div>
            )}
          </div>
          
          {/* Guardian Info */}
          <div className="flex items-start gap-3 mb-4 p-4 rounded-xl" style={{ backgroundColor: colors.sableChaud }}>
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: colors.blanc }}>
              <span className="text-lg" style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
                {place.guide_prenom?.charAt(0) || 'G'}{place.guide_nom?.charAt(0) || ''}
              </span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-sm font-medium" style={{ color: colors.noirCarbone }}>
                  {place.guide_prenom} {place.guide_nom}
                </p>
                {place.est_super_guide && (
                  <span className="px-2 py-0.5 rounded text-xs" style={{ backgroundColor: colors.noirCarbone, color: colors.blanc }}>
                    ★ Super
                  </span>
                )}
              </div>
              <p className="text-xs" style={{ color: colors.noirCarbone, opacity: 0.6 }}>
                Guardian depuis {place.guide_depuis || '2019'}
              </p>
            </div>
          </div>
          
          {/* Indice du Guardian */}
          {place.indice && (
            <div className="mb-4 p-4 rounded-xl" style={{ backgroundColor: colors.sableChaud }}>
              <p className="text-sm italic" style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
                "{place.indice}"
              </p>
            </div>
          )}
          
          {/* Badges */}
          <div className="flex gap-2 mb-4">
            <div className="px-3 py-1 rounded-full text-xs flex items-center gap-1" style={{ backgroundColor: colors.saugePale + '20', color: colors.saugeDark }}>
              <Icons.Shield />
              <span>Protégé</span>
            </div>
            <div className="px-3 py-1 rounded-full text-xs flex items-center gap-1" style={{ backgroundColor: colors.saugePale + '20', color: colors.saugeDark }}>
              <Icons.Verified />
              <span>Vérifié</span>
            </div>
            {place.nb_visites_confirmees && (
              <div className="px-3 py-1 rounded-full text-xs flex items-center gap-1" style={{ backgroundColor: colors.saugePale + '20', color: colors.saugeDark }}>
                <span>👥</span>
                <span>{place.nb_visites_confirmees} visites</span>
              </div>
            )}
          </div>
          
          {/* What to expect */}
          {place.description && (
            <div className="mb-4">
              <h3 className="text-sm font-medium mb-2" style={{ color: colors.noirCarbone }}>À QUOI S'ATTENDRE</h3>
              <p className="text-sm" style={{ color: colors.noirCarbone, opacity: 0.7 }}>
                {place.description}
              </p>
            </div>
          )}
        </div>
        
        {/* Commentaires */}
        <div className="px-6 pb-6">
          <h3 className="text-lg font-medium mb-4" style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
            Commentaires ({avis.length})
          </h3>
          
          {loadingAvis ? (
            <p className="text-sm opacity-50" style={{ color: colors.noirCarbone }}>Chargement...</p>
          ) : avis.length === 0 ? (
            <p className="text-sm opacity-50" style={{ color: colors.noirCarbone }}>Aucun commentaire pour le moment.</p>
          ) : (
            <div className="space-y-4">
              {avis.map((avisItem) => (
                <div key={avisItem.id} className="p-4 rounded-xl" style={{ backgroundColor: colors.sableChaud }}>
                  <div className="flex items-start gap-3 mb-2">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs" style={{ backgroundColor: colors.blanc, color: colors.noirCarbone }}>
                      {avisItem.prenom?.charAt(0) || 'U'}{avisItem.nom?.charAt(0) || ''}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm font-medium" style={{ color: colors.noirCarbone }}>
                          {avisItem.prenom} {avisItem.nom}
                        </p>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Icons.Star key={i} filled={i < avisItem.note} />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs" style={{ color: colors.noirCarbone, opacity: 0.5 }}>
                        {formatDate(avisItem.created_at)}
                      </p>
                    </div>
                  </div>
                  {avisItem.commentaire && (
                    <p className="text-sm" style={{ color: colors.noirCarbone, opacity: 0.8 }}>
                      {avisItem.commentaire}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
        
        {/* Bouton Start Drift */}
        <div className="sticky bottom-0 px-6 py-4 bg-white border-t" style={{ borderColor: colors.sableChaud }}>
          <button
            onClick={() => {
              onStartDrift && onStartDrift(place);
              onClose();
            }}
            className="w-full py-4 rounded-full flex items-center justify-center gap-2 transition-all hover:scale-[1.02]"
            style={{ backgroundColor: colors.saugePale, color: colors.blanc }}>
            <Icons.Route />
            <span style={{ fontFamily: 'system-ui, sans-serif' }}>Start Drift</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================
// Écran Boussole (Interface Centrale)
// ============================================
const CompassScreen = ({ destination, onSelectPlace, onShowDetails, onStartDrift, onClearDestination }) => {
  const [userPosition, setUserPosition] = useState(null);
  const [angle, setAngle] = useState(0);
  const [distance, setDistance] = useState(0);
  const [pulse, setPulse] = useState(false);
  const [heading, setHeading] = useState(0);
  const [nearbySecrets, setNearbySecrets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlace, setSelectedPlace] = useState(null);
  
  // Récupérer la position de l'utilisateur
  useEffect(() => {
    if (!navigator.geolocation) {
      setUserPosition([43.6047, 1.4442]); // Toulouse par défaut
      return;
    }
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserPosition([position.coords.latitude, position.coords.longitude]);
      },
      () => {
        setUserPosition([43.6047, 1.4442]); // Fallback
      },
      { enableHighAccuracy: true, timeout: 5000 }
    );
  }, []);
  
  // Récupérer les secrets à proximité
  useEffect(() => {
    if (!userPosition) return;
    
    const fetchSecrets = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `http://localhost:3001/api/checkpoints?lat=${userPosition[0]}&lng=${userPosition[1]}&radius=5`
        );
        const data = await response.json();
        if (data.success) {
          // Récupérer les détails complets pour chaque checkpoint
          const secretsWithDetails = await Promise.all(
            data.checkpoints.slice(0, 10).map(async (checkpoint) => {
              try {
                const detailResponse = await fetch(`http://localhost:3001/api/lieux/${checkpoint.id}`);
                const detailData = await detailResponse.json();
                if (detailData.success) {
                  return { ...detailData.lieu, distance: checkpoint.distance };
                }
                return checkpoint;
              } catch {
                return checkpoint;
              }
            })
          );
          setNearbySecrets(secretsWithDetails);
        }
      } catch (error) {
        console.error('Erreur lors de la récupération des secrets:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchSecrets();
  }, [userPosition]);
  
  // Si une destination est active, afficher la boussole
  useEffect(() => {
    if (!destination || !userPosition) return;
    
    const watchId = navigator.geolocation?.watchPosition(
      (position) => {
        setUserPosition([position.coords.latitude, position.coords.longitude]);
        if (position.coords.heading !== null && !isNaN(position.coords.heading)) {
          setHeading(position.coords.heading);
        }
      },
      () => {},
      { enableHighAccuracy: true, timeout: 5000, maximumAge: 1000 }
    );
    
    return () => {
      if (watchId) navigator.geolocation?.clearWatch(watchId);
    };
  }, [destination]);
  
  // Calculer l'angle et la distance vers la destination
  useEffect(() => {
    if (!userPosition || !destination) return;
    
    const [userLat, userLon] = userPosition;
    const [destLat, destLon] = [destination.latitude, destination.longitude];
    
    const dist = calculateDistance(userLat, userLon, destLat, destLon);
    setDistance(dist);
    
    const bearing = calculateBearing(userLat, userLon, destLat, destLon);
    const adjustedAngle = heading ? bearing - heading : bearing;
    setAngle(adjustedAngle);
    
    setPulse(true);
    setTimeout(() => setPulse(false), 500);
  }, [userPosition, destination, heading]);
  
  // Si une destination est active, afficher la boussole
  if (destination) {
    const currentPlace = destination;
    
    return (
      <div className="h-full flex flex-col pb-20" style={{ backgroundColor: colors.sableLune }}>
        <div className="px-6 pt-6 pb-4">
          <p className="text-xs tracking-wider opacity-50 mb-1"
             style={{ color: colors.noirCarbone, fontFamily: 'system-ui, sans-serif' }}>
            VOTRE PROCHAINE DÉCOUVERTE
          </p>
          <h2 className="text-2xl"
              style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
            {currentPlace.name}
          </h2>
          <p className="text-sm opacity-60 mt-1"
             style={{ color: colors.noirCarbone, fontFamily: 'system-ui, sans-serif' }}>
            {currentPlace.type}
          </p>
        </div>
        
        <div className="flex-1 flex items-center justify-center relative">
          <div className="absolute w-72 h-72 rounded-full border opacity-10"
               style={{ borderColor: colors.noirCarbone }} />
          <div className="absolute w-56 h-56 rounded-full border opacity-15"
               style={{ borderColor: colors.noirCarbone }} />
          <div className="absolute w-40 h-40 rounded-full border opacity-20"
               style={{ borderColor: colors.noirCarbone }} />
          
          <div className={`absolute w-32 h-32 rounded-full transition-all duration-1000 ${pulse ? 'scale-150 opacity-0' : 'scale-100 opacity-20'}`}
               style={{ backgroundColor: colors.saugePale }} />
          
          <div className="relative w-28 h-28 rounded-full flex items-center justify-center"
               style={{ backgroundColor: colors.blanc, boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
            <div 
              className="absolute w-1 h-20 transition-transform duration-500"
              style={{ 
                transform: `rotate(${angle}deg)`,
                transformOrigin: 'center center',
              }}>
              <div className="w-full h-1/2 rounded-t-full"
                   style={{ background: `linear-gradient(180deg, ${colors.saugePale} 0%, ${colors.saugeDark} 100%)` }} />
              <div className="w-full h-1/2 rounded-b-full opacity-30"
                   style={{ backgroundColor: colors.noirCarbone }} />
            </div>
            <div className="w-4 h-4 rounded-full z-10"
                 style={{ backgroundColor: colors.noirCarbone }} />
          </div>
          
          <div className="absolute bottom-24 flex flex-col items-center">
            {distance > 0 ? (
              <>
                <span className="text-4xl font-light"
                      style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
                  {distance < 0.1 ? Math.round(distance * 1000) : distance.toFixed(distance < 1 ? 2 : 1)}
                </span>
                <span className="text-sm opacity-50"
                      style={{ color: colors.noirCarbone, fontFamily: 'system-ui, sans-serif' }}>
                  {distance < 0.1 ? 'mètres' : 'kilomètres'}
                </span>
              </>
            ) : (
              <>
                <span className="text-4xl font-light"
                      style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
                  --
                </span>
                <span className="text-sm opacity-50"
                      style={{ color: colors.noirCarbone, fontFamily: 'system-ui, sans-serif' }}>
                  kilomètres
                </span>
              </>
            )}
          </div>
        </div>
        
        <div className="mx-6 mb-6 p-5 rounded-2xl"
             style={{ backgroundColor: colors.blanc }}>
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
                   style={{ backgroundColor: colors.sableChaud, color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
                {currentPlace.guide ? currentPlace.guide.charAt(0).toUpperCase() : 'G'}
              </div>
              <div>
                <p className="text-sm font-medium" style={{ color: colors.noirCarbone }}>{currentPlace.guide || 'Guide Local'}</p>
                <p className="text-xs opacity-50" style={{ color: colors.noirCarbone }}>Local vérifié</p>
              </div>
            </div>
            <span style={{ color: colors.saugePale }}><Icons.Verified /></span>
          </div>
          {currentPlace.hint && (
            <p className="text-sm italic opacity-70"
               style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
              "{currentPlace.hint}"
            </p>
          )}
        </div>
        
        <button 
          onClick={() => {
            // Réinitialiser la destination pour revenir à la liste Nearby Secrets
            if (onClearDestination) {
              onClearDestination();
            } else if (onSelectPlace) {
              onSelectPlace(currentPlace);
            }
          }}
          className="mx-6 mb-24 py-4 rounded-full text-center transition-all hover:scale-[1.02] active:scale-[0.98]"
          style={{ backgroundColor: colors.saugePale, color: colors.blanc, fontFamily: 'system-ui, sans-serif', letterSpacing: '0.05em' }}>
          Je suis arrivé(e)
        </button>
      </div>
    );
  }
  
  // Sinon, afficher la liste des secrets à proximité
  return (
    <div className="h-full overflow-y-auto pb-20" style={{ backgroundColor: colors.sableLune }}>
      <div className="px-6 pt-6 pb-4">
        <h1 className="text-2xl mb-1" style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
          Nearby Secrets
        </h1>
        <p className="text-sm opacity-60" style={{ color: colors.noirCarbone }}>
          Les secrets bien gardés près de vous
        </p>
      </div>
      
      {loading ? (
        <div className="px-6 py-8 text-center">
          <p className="text-sm opacity-50" style={{ color: colors.noirCarbone }}>Chargement...</p>
        </div>
      ) : nearbySecrets.length === 0 ? (
        <div className="px-6 py-8 text-center">
          <p className="text-sm opacity-50" style={{ color: colors.noirCarbone }}>Aucun secret à proximité.</p>
        </div>
      ) : (
        <div className="px-6 space-y-4 pb-6">
          {nearbySecrets.map((secret) => (
            <div key={secret.id} className="rounded-2xl overflow-hidden" style={{ backgroundColor: colors.blanc }}>
              {/* Image */}
              <div className="relative w-full h-48" style={{ backgroundColor: colors.sableChaud }}>
                {secret.image_principale_url ? (
                  <img src={secret.image_principale_url} alt={secret.nom} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-5xl">{secret.categorie_icone || '📍'}</span>
                  </div>
                )}
                {secret.distance && (
                  <div className="absolute bottom-3 left-3 px-2 py-1 rounded-full text-xs" style={{ backgroundColor: colors.saugePale, color: colors.blanc }}>
                    {secret.distance}
                  </div>
                )}
              </div>
              
              {/* Contenu */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="text-lg mb-1" style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
                      {secret.nom}
                    </h3>
                    <div className="flex items-center gap-2 text-sm" style={{ color: colors.noirCarbone, opacity: 0.6 }}>
                      <Icons.Location />
                      <span>{secret.distance || '--'}</span>
                    </div>
                  </div>
                  {secret.categorie_icone && (
                    <div className="w-10 h-10 rounded-full flex items-center justify-center ml-2" style={{ backgroundColor: colors.saugePale + '20' }}>
                      <span className="text-xl">{secret.categorie_icone}</span>
                    </div>
                  )}
                </div>
                
                {/* Local Insight */}
                {secret.indice && (
                  <div className="mb-3 p-3 rounded-xl" style={{ backgroundColor: colors.sableChaud }}>
                    <p className="text-xs italic mb-1" style={{ color: colors.noirCarbone, opacity: 0.6 }}>
                      Local Insight
                    </p>
                    <p className="text-sm italic" style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
                      "{secret.indice}"
                    </p>
                  </div>
                )}
                
                {/* Guardians */}
                {secret.nb_avis > 0 && (
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex -space-x-2">
                      {[...Array(Math.min(3, secret.nb_avis))].map((_, i) => (
                        <div key={i} className="w-6 h-6 rounded-full border-2 border-white" style={{ backgroundColor: colors.saugePale }} />
                      ))}
                    </div>
                    <span className="text-xs" style={{ color: colors.noirCarbone, opacity: 0.6 }}>
                      {secret.nb_avis} guardian{secret.nb_avis > 1 ? 's' : ''}
                    </span>
                  </div>
                )}
                
                {/* Bouton Détails */}
                <button
                  onClick={() => {
                    // Récupérer les détails complets
                    fetch(`http://localhost:3001/api/lieux/${secret.id}`)
                      .then(res => res.json())
                      .then(data => {
                        if (data.success) {
                          setSelectedPlace({ ...data.lieu, distance: secret.distance });
                        }
                      })
                      .catch(err => console.error('Erreur:', err));
                  }}
                  className="w-full py-3 rounded-full text-sm transition-all hover:scale-[1.02]"
                  style={{ backgroundColor: colors.saugePale, color: colors.blanc }}>
                  Détails
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {/* Modal de détails */}
      {selectedPlace && (
        <PlaceDetailModal
          place={selectedPlace}
          onClose={() => setSelectedPlace(null)}
          onStartDrift={(place) => {
            onStartDrift && onStartDrift(place);
            setSelectedPlace(null);
          }}
        />
      )}
    </div>
  );
};

// ============================================
// Écran Carte (Navigation Floue avec Leaflet)
// ============================================
// Le composant MapScreen est importé en haut du fichier

// ============================================
// Profil Guide Local
// ============================================
const GuideProfileScreen = ({ onBack }) => {
  const guide = {
    name: "Marie Dubois",
    location: "Provence, France",
    since: "2019",
    verified: true,
    isSuperGuide: true,
    avatar: "M",
    bio: "Née à Aix, j'ai grandi entre les marchés et les calanques. Je partage mes coins préférés avec ceux qui savent prendre le temps.",
    stats: { places: 24, routes: 8, followers: 156 },
    places: [
      { name: "Chez Mamie Louise", type: "Restaurant", rating: 4.9 },
      { name: "Vue secrète du Luberon", type: "Panorama", rating: 5.0 },
      { name: "Boulangerie du vieux port", type: "Commerce", rating: 4.8 },
    ],
    routes: [
      { name: "Matinée à Aix", duration: "3h", stops: 5 },
      { name: "Calanques secrètes", duration: "6h", stops: 4 },
    ],
  };
  
  return (
    <div className="h-full overflow-y-auto pb-24" style={{ backgroundColor: colors.sableLune }}>
      
      {/* Header avec fond */}
      <div className="relative h-44" style={{ backgroundColor: colors.sableChaud }}>
        <button 
          onClick={onBack}
          className="absolute top-6 left-4 w-10 h-10 rounded-full flex items-center justify-center"
          style={{ backgroundColor: colors.blanc }}>
          <span style={{ color: colors.noirCarbone }}><Icons.Back /></span>
        </button>
        
        {/* Pattern décoratif */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 50" preserveAspectRatio="none">
            <circle cx="80" cy="30" r="25" fill={colors.saugePale} />
            <circle cx="20" cy="40" r="15" fill={colors.saugePale} />
          </svg>
        </div>
      </div>
      
      {/* Avatar et infos principales */}
      <div className="px-6 -mt-16 relative z-10">
        <div className="flex items-end gap-4 mb-4">
          <div className="w-28 h-28 rounded-2xl flex items-center justify-center text-4xl shadow-lg"
               style={{ backgroundColor: colors.blanc, color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
            {guide.avatar}
          </div>
          <div className="flex-1 pb-2">
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-xl" style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
                {guide.name}
              </h1>
              {guide.verified && <span style={{ color: colors.saugePale }}><Icons.Verified /></span>}
            </div>
            <p className="text-sm opacity-60" style={{ color: colors.noirCarbone }}>
              {guide.location} · Depuis {guide.since}
            </p>
          </div>
        </div>
        
        {/* Badge Super Guide */}
        {guide.isSuperGuide && (
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
               style={{ backgroundColor: colors.saugePale + '20' }}>
            <span style={{ color: colors.saugePale }}><Icons.Star filled /></span>
            <span className="text-sm" style={{ color: colors.saugeDark, fontFamily: 'system-ui, sans-serif' }}>
              Super Guide
            </span>
          </div>
        )}
        
        {/* Bio */}
        <p className="text-sm leading-relaxed mb-6 italic"
           style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif', opacity: 0.8 }}>
          "{guide.bio}"
        </p>
        
        {/* Stats */}
        <div className="flex justify-around py-4 mb-6 rounded-xl"
             style={{ backgroundColor: colors.blanc }}>
          {[
            { value: guide.stats.places, label: 'Lieux' },
            { value: guide.stats.routes, label: 'Itinéraires' },
            { value: guide.stats.followers, label: 'Abonnés' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-2xl font-light" style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
                {stat.value}
              </p>
              <p className="text-xs opacity-50" style={{ color: colors.noirCarbone }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
        
        {/* Ses lieux */}
        <div className="mb-6">
          <h2 className="text-sm tracking-wider opacity-50 mb-3"
              style={{ color: colors.noirCarbone, fontFamily: 'system-ui, sans-serif' }}>
            SES LIEUX PARTAGÉS
          </h2>
          <div className="space-y-3">
            {guide.places.map((place, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl"
                   style={{ backgroundColor: colors.blanc }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center"
                       style={{ backgroundColor: colors.sableChaud }}>
                    <span style={{ color: colors.saugePale }}><Icons.Location /></span>
                  </div>
                  <div>
                    <p className="text-sm" style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
                      {place.name}
                    </p>
                    <p className="text-xs opacity-50" style={{ color: colors.noirCarbone }}>
                      {place.type}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1" style={{ color: colors.saugePale }}>
                  <Icons.Star filled />
                  <span className="text-sm">{place.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Ses itinéraires */}
        <div className="mb-6">
          <h2 className="text-sm tracking-wider opacity-50 mb-3"
              style={{ color: colors.noirCarbone, fontFamily: 'system-ui, sans-serif' }}>
            SES ITINÉRAIRES
          </h2>
          <div className="space-y-3">
            {guide.routes.map((route, i) => (
              <div key={i} className="p-4 rounded-xl"
                   style={{ backgroundColor: colors.blanc }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center"
                       style={{ backgroundColor: colors.saugePale + '20' }}>
                    <span style={{ color: colors.saugePale }}><Icons.Route /></span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm" style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
                      {route.name}
                    </p>
                    <p className="text-xs opacity-50" style={{ color: colors.noirCarbone }}>
                      {route.duration} · {route.stops} étapes
                    </p>
                  </div>
                  <button className="px-4 py-2 rounded-full text-xs"
                          style={{ backgroundColor: colors.sableChaud, color: colors.noirCarbone }}>
                    Voir
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Bouton suivre */}
        <button className="w-full py-4 rounded-full text-center mb-6"
                style={{ backgroundColor: colors.noirCarbone, color: colors.sableLune, fontFamily: 'system-ui, sans-serif' }}>
          Suivre ce guide
        </button>
      </div>
    </div>
  );
};

// ============================================
// Écran Drifts (Itinéraires)
// ============================================
const DriftsScreen = ({ onStartDrift }) => {
  const [drifts, setDrifts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchDrifts = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:3001/api/itineraires');
        const data = await response.json();
        
        if (data.success && data.itineraires.length > 0) {
          setDrifts(data.itineraires);
        } else {
          // Données de démonstration avec images
          setDrifts([
            {
              id: 1,
              nom: "Morning in Le Marais",
              description: "Start with coffee at a hidden courtyard café, discover medieval passages, and end at a secret garden known only to locals.",
              duree_minutes: 45,
              distance_km: 2.3,
              nb_etapes: 5,
              guide_prenom: "Laurent",
              guide_nom: "Chevalier",
              est_super_guide: true,
              image_url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=400&fit=crop",
            },
            {
              id: 2,
              nom: "Evening Secrets of Montmartre",
              description: "Discover hidden courtyards and local bistros as the sun sets over Paris.",
              duree_minutes: 75,
              distance_km: 3.8,
              nb_etapes: 6,
              guide_prenom: "Sophie",
              guide_nom: "Toulouse",
              est_super_guide: true,
              image_url: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800&h=400&fit=crop",
            },
            {
              id: 3,
              nom: "Toulouse Cachée",
              description: "Explore the hidden gems of the pink city, from secret courtyards to local markets.",
              duree_minutes: 120,
              distance_km: 4.5,
              nb_etapes: 7,
              guide_prenom: "Marie",
              guide_nom: "Dubois",
              est_super_guide: false,
              image_url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=400&fit=crop",
            },
          ]);
        }
      } catch (error) {
        console.error('Erreur lors de la récupération des drifts:', error);
        // Données de démonstration en cas d'erreur
        setDrifts([
          {
            id: 1,
            nom: "Morning in Le Marais",
            description: "Start with coffee at a hidden courtyard café, discover medieval passages, and end at a secret garden known only to locals.",
            duree_minutes: 45,
            distance_km: 2.3,
            nb_etapes: 5,
            guide_prenom: "Laurent",
            guide_nom: "Chevalier",
            est_super_guide: true,
            image_url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=400&fit=crop",
          },
          {
            id: 2,
            nom: "Evening Secrets of Montmartre",
            description: "Discover hidden courtyards and local bistros as the sun sets over Paris.",
            duree_minutes: 75,
            distance_km: 3.8,
            nb_etapes: 6,
            guide_prenom: "Sophie",
            guide_nom: "Toulouse",
            est_super_guide: true,
            image_url: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800&h=400&fit=crop",
          },
        ]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchDrifts();
  }, []);
  
  const formatDuration = (minutes) => {
    if (minutes < 60) {
      return `${minutes} min`;
    }
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}min` : `${hours}h`;
  };
  
  return (
    <div className="h-full overflow-y-auto pb-24" style={{ backgroundColor: colors.sableLune }}>
      {/* Header */}
      <div className="px-6 pt-6 pb-4">
        <h1 className="text-2xl mb-1" style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
          Curated Drifts
        </h1>
        <p className="text-sm opacity-60" style={{ color: colors.noirCarbone }}>
          Guided walks created by local guardians
        </p>
      </div>
      
      {/* Liste des drifts */}
      {loading ? (
        <div className="px-6 py-8 text-center">
          <p className="text-sm opacity-50" style={{ color: colors.noirCarbone }}>Chargement...</p>
        </div>
      ) : drifts.length === 0 ? (
        <div className="px-6 py-8 text-center">
          <p className="text-sm opacity-50" style={{ color: colors.noirCarbone }}>Aucun drift disponible.</p>
        </div>
      ) : (
        <div className="px-6 space-y-4 pb-6">
          {drifts.map((drift) => (
            <div key={drift.id} className="rounded-2xl overflow-hidden" style={{ backgroundColor: colors.blanc }}>
              {/* Image avec badges overlay */}
              <div className="relative w-full h-56" style={{ backgroundColor: colors.sableChaud }}>
                {drift.image_url ? (
                  <img 
                    src={drift.image_url} 
                    alt={drift.nom} 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = `<div class="w-full h-full flex items-center justify-center" style="background: linear-gradient(135deg, ${colors.saugePale}20 0%, ${colors.sableChaud} 100%)"><span class="text-6xl">🚶</span></div>`;
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${colors.saugePale}20 0%, ${colors.sableChaud} 100%)` }}>
                    <span className="text-6xl">🚶</span>
                  </div>
                )}
                
                {/* Badge durée (top-left) */}
                <div className="absolute top-3 left-3 px-3 py-1.5 rounded-lg flex items-center gap-1.5" 
                     style={{ backgroundColor: colors.noirCarbone, color: colors.blanc }}>
                  <span>🕐</span>
                  <span className="text-xs font-medium">{formatDuration(drift.duree_minutes)}</span>
                </div>
                
                {/* Badge distance (top-right) */}
                <div className="absolute top-3 right-3 px-3 py-1.5 rounded-lg flex items-center gap-1.5" 
                     style={{ backgroundColor: colors.noirCarbone, color: colors.blanc }}>
                  <span>🚶</span>
                  <span className="text-xs font-medium">{drift.distance_km.toFixed(1)} km</span>
                </div>
              </div>
              
              {/* Contenu */}
              <div className="p-5">
                {/* Titre */}
                <h3 className="text-xl font-bold mb-2" style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
                  {drift.nom}
                </h3>
                
                {/* Description */}
                <p className="text-sm mb-4" style={{ color: colors.noirCarbone, opacity: 0.7, lineHeight: '1.5' }}>
                  {drift.description}
                </p>
                
                {/* Guardian Info */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center" 
                       style={{ backgroundColor: colors.saugePale }}>
                    <span className="text-sm font-medium" style={{ color: colors.blanc }}>
                      {drift.guide_prenom?.charAt(0) || 'G'}{drift.guide_nom?.charAt(0) || ''}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium" style={{ color: colors.noirCarbone }}>
                      {drift.guide_prenom} {drift.guide_nom}
                    </p>
                    {drift.est_super_guide && (
                      <p className="text-xs" style={{ color: colors.noirCarbone, opacity: 0.6 }}>
                        Super Guardian
                      </p>
                    )}
                  </div>
                </div>
                
                {/* Bottom row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Icons.Location style={{ color: colors.saugePale }} />
                    <span className="text-sm" style={{ color: colors.noirCarbone }}>
                      {drift.nb_etapes || 5} checkpoint{drift.nb_etapes > 1 ? 's' : ''}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      // Pour l'instant, on peut juste afficher un message
                      // Plus tard, on pourra implémenter la navigation de drift
                      if (onStartDrift) {
                        // Créer un objet drift pour la navigation
                        onStartDrift({
                          id: drift.id,
                          name: drift.nom,
                          type: 'Drift',
                          latitude: 43.6047, // Coordonnées par défaut
                          longitude: 1.4442,
                          description: drift.description,
                        });
                      }
                    }}
                    className="px-6 py-2.5 rounded-full text-sm font-medium transition-all hover:scale-[1.02]"
                    style={{ backgroundColor: colors.saugePale, color: colors.blanc }}>
                    Start Drift
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ============================================
// Écran Saved (Favoris)
// ============================================
const SavedScreen = ({ onShowDetails, onStartDrift }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [savedSecrets, setSavedSecrets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlace, setSelectedPlace] = useState(null);
  
  const categories = [
    { id: 'all', label: 'All', count: 24 },
    { id: 'restaurant', label: 'Restaurants', count: 12 },
    { id: 'cafe', label: 'Cafés', count: 5 },
    { id: 'panorama', label: 'Panoramas', count: 7 },
  ];
  
  // Récupérer les secrets sauvegardés
  useEffect(() => {
    const fetchSavedSecrets = async () => {
      try {
        setLoading(true);
        // Pour l'instant, utiliser des données de démonstration
        // Plus tard, on pourra créer un endpoint /api/favoris
        const response = await fetch('http://localhost:3001/api/checkpoints?lat=43.6047&lng=1.4442&radius=5');
        const data = await response.json();
        
        if (data.success && data.checkpoints.length > 0) {
          // Récupérer les détails complets pour chaque checkpoint
          const secretsWithDetails = await Promise.all(
            data.checkpoints.slice(0, 8).map(async (checkpoint) => {
              try {
                const detailResponse = await fetch(`http://localhost:3001/api/lieux/${checkpoint.id}`);
                const detailData = await detailResponse.json();
                if (detailData.success) {
                  return { ...detailData.lieu, distance: checkpoint.distance, isFavorite: true };
                }
                return { ...checkpoint, isFavorite: true };
              } catch {
                return { ...checkpoint, isFavorite: true };
              }
            })
          );
          setSavedSecrets(secretsWithDetails);
        } else {
          // Données de démonstration avec images
          setSavedSecrets([
            {
              id: 1,
              nom: "Chez Marie",
              categorie_nom: "Restaurant",
              categorie_icone: "🍽",
              distance: "280m",
              ville: "Toulouse",
              image_principale_url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop",
              latitude: 43.6047,
              longitude: 1.4442,
              isFavorite: true,
            },
            {
              id: 2,
              nom: "Librairie Obscure",
              categorie_nom: "Livre",
              categorie_icone: "📚",
              distance: "520m",
              ville: "Toulouse",
              image_principale_url: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop",
              latitude: 43.6045,
              longitude: 1.4440,
              isFavorite: true,
            },
            {
              id: 3,
              nom: "Jardin Suspendu",
              categorie_nom: "Nature",
              categorie_icone: "🌿",
              distance: "320m",
              ville: "Toulouse",
              image_principale_url: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop",
              latitude: 43.6048,
              longitude: 1.4445,
              isFavorite: true,
            },
            {
              id: 4,
              nom: "Café Lumière",
              categorie_nom: "Café",
              categorie_icone: "☕",
              distance: "680m",
              ville: "Toulouse",
              image_principale_url: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop",
              latitude: 43.6050,
              longitude: 1.4450,
              isFavorite: true,
            },
          ]);
        }
      } catch (error) {
        console.error('Erreur lors de la récupération des favoris:', error);
        // Données de démonstration en cas d'erreur
        setSavedSecrets([
          {
            id: 1,
            nom: "Chez Marie",
            categorie_nom: "Restaurant",
            categorie_icone: "🍽",
            distance: "280m",
            ville: "Toulouse",
            image_principale_url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop",
            latitude: 43.6047,
            longitude: 1.4442,
            isFavorite: true,
          },
          {
            id: 2,
            nom: "Librairie Obscure",
            categorie_nom: "Livre",
            categorie_icone: "📚",
            distance: "520m",
            ville: "Toulouse",
            image_principale_url: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop",
            latitude: 43.6045,
            longitude: 1.4440,
            isFavorite: true,
          },
          {
            id: 3,
            nom: "Jardin Suspendu",
            categorie_nom: "Nature",
            categorie_icone: "🌿",
            distance: "320m",
            ville: "Toulouse",
            image_principale_url: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop",
            latitude: 43.6048,
            longitude: 1.4445,
            isFavorite: true,
          },
          {
            id: 4,
            nom: "Café Lumière",
            categorie_nom: "Café",
            categorie_icone: "☕",
            distance: "680m",
            ville: "Toulouse",
            image_principale_url: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&h=300&fit=crop",
            latitude: 43.6050,
            longitude: 1.4450,
            isFavorite: true,
          },
        ]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchSavedSecrets();
  }, []);
  
  const filteredSecrets = selectedCategory === 'all' 
    ? savedSecrets 
    : savedSecrets.filter(secret => {
        const cat = secret.categorie_nom?.toLowerCase() || '';
        return cat.includes(selectedCategory);
      });
  
  return (
    <div className="h-full overflow-y-auto pb-24" style={{ backgroundColor: colors.sableLune }}>
      {/* Header */}
      <div className="px-6 pt-6 pb-4">
        <h1 className="text-2xl mb-1" style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
          Saved Secrets
        </h1>
        <p className="text-sm opacity-60" style={{ color: colors.noirCarbone }}>
          Your personal collection of hidden gems
        </p>
      </div>
      
      {/* Filtres par catégorie */}
      <div className="px-6 mb-4">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className="px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all"
              style={{
                backgroundColor: selectedCategory === cat.id ? colors.noirCarbone : colors.blanc,
                color: selectedCategory === cat.id ? colors.blanc : colors.noirCarbone,
                fontFamily: 'system-ui, sans-serif',
              }}>
              {cat.label} ({cat.count})
            </button>
          ))}
        </div>
      </div>
      
      {/* Grille de secrets sauvegardés */}
      {loading ? (
        <div className="px-6 py-8 text-center">
          <p className="text-sm opacity-50" style={{ color: colors.noirCarbone }}>Chargement...</p>
        </div>
      ) : filteredSecrets.length === 0 ? (
        <div className="px-6 py-8 text-center">
          <p className="text-sm opacity-50" style={{ color: colors.noirCarbone }}>Aucun secret sauvegardé.</p>
        </div>
      ) : (
        <div className="px-6 grid grid-cols-2 gap-4 pb-6">
          {filteredSecrets.map((secret) => (
            <div key={secret.id} className="rounded-2xl overflow-hidden" style={{ backgroundColor: colors.blanc }}>
              {/* Image */}
              <div className="relative w-full h-40" style={{ backgroundColor: colors.sableChaud }}>
                {secret.image_principale_url ? (
                  <img 
                    src={secret.image_principale_url} 
                    alt={secret.nom} 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = `<div class="w-full h-full flex items-center justify-center"><span class="text-5xl">${secret.categorie_icone || '📍'}</span></div>`;
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-5xl">{secret.categorie_icone || '📍'}</span>
                  </div>
                )}
                {/* Bouton favori */}
                <button className="absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center" 
                        style={{ backgroundColor: colors.blanc }}>
                  <Icons.Heart filled={true} style={{ color: colors.saugePale }} />
                </button>
              </div>
              
              {/* Contenu */}
              <div className="p-3">
                <h3 className="text-base font-medium mb-1" style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
                  {secret.nom}
                </h3>
                <div className="flex items-center gap-1 mb-2 text-xs" style={{ color: colors.noirCarbone, opacity: 0.6 }}>
                  <Icons.Location style={{ color: colors.saugePale }} />
                  <span>{secret.distance || '--'}</span>
                </div>
                <button
                  onClick={() => {
                    // Récupérer les détails complets
                    fetch(`http://localhost:3001/api/lieux/${secret.id}`)
                      .then(res => res.json())
                      .then(data => {
                        if (data.success) {
                          setSelectedPlace({ ...data.lieu, distance: secret.distance });
                        } else {
                          setSelectedPlace({ ...secret, nom: secret.nom || secret.name });
                        }
                      })
                      .catch(() => {
                        setSelectedPlace({ ...secret, nom: secret.nom || secret.name });
                      });
                  }}
                  className="w-full py-2 rounded-full text-xs transition-all hover:scale-[1.02]"
                  style={{ backgroundColor: colors.sableChaud, color: colors.noirCarbone }}>
                  Navigate
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {/* Modal de détails */}
      {selectedPlace && (
        <PlaceDetailModal
          place={selectedPlace}
          onClose={() => setSelectedPlace(null)}
          onStartDrift={(place) => {
            onStartDrift && onStartDrift(place);
            setSelectedPlace(null);
          }}
        />
      )}
    </div>
  );
};

// ============================================
// Écran Découvrir (Search)
// ============================================
const DiscoverScreen = () => {
  const categories = [
    { name: "Restaurants", count: 48, emoji: "🍽" },
    { name: "Panoramas", count: 23, emoji: "🌄" },
    { name: "Marchés", count: 15, emoji: "🛒" },
    { name: "Nature", count: 31, emoji: "🌿" },
    { name: "Artisanat", count: 19, emoji: "🎨" },
    { name: "Cafés", count: 27, emoji: "☕" },
  ];
  
  const featured = [
    { name: "Secrets de Provence", guides: 12, places: 89, region: "Provence" },
    { name: "Paris caché", guides: 8, places: 56, region: "Île-de-France" },
  ];
  
  return (
    <div className="h-full overflow-y-auto pb-24" style={{ backgroundColor: colors.sableLune }}>
      
      {/* Header */}
      <div className="px-6 pt-6 pb-4">
        <h1 className="text-2xl mb-1" style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
          Découvrir
        </h1>
        <p className="text-sm opacity-60" style={{ color: colors.noirCarbone }}>
          Les secrets bien gardés des locaux
        </p>
      </div>
      
      {/* Barre de recherche */}
      <div className="px-6 mb-6">
        <div className="flex items-center gap-3 px-4 py-3 rounded-full"
             style={{ backgroundColor: colors.blanc }}>
          <span style={{ color: colors.noirCarbone, opacity: 0.4 }}><Icons.Search /></span>
          <input 
            type="text"
            placeholder="Rechercher une région, un lieu..."
            className="flex-1 bg-transparent outline-none text-sm"
            style={{ color: colors.noirCarbone, fontFamily: 'system-ui, sans-serif' }}
          />
        </div>
      </div>
      
      {/* Catégories */}
      <div className="px-6 mb-6">
        <h2 className="text-sm tracking-wider opacity-50 mb-3"
            style={{ color: colors.noirCarbone, fontFamily: 'system-ui, sans-serif' }}>
          CATÉGORIES
        </h2>
        <div className="grid grid-cols-3 gap-3">
          {categories.map((cat, i) => (
            <button key={i} className="p-4 rounded-xl text-center transition-all hover:scale-105"
                    style={{ backgroundColor: colors.blanc }}>
              <span className="text-2xl mb-2 block">{cat.emoji}</span>
              <p className="text-sm mb-1" style={{ color: colors.noirCarbone, fontFamily: 'Georgia, serif' }}>
                {cat.name}
              </p>
              <p className="text-xs opacity-40" style={{ color: colors.noirCarbone }}>
                {cat.count} lieux
              </p>
            </button>
          ))}
        </div>
      </div>
      
      {/* Collections en vedette */}
      <div className="px-6">
        <h2 className="text-sm tracking-wider opacity-50 mb-3"
            style={{ color: colors.noirCarbone, fontFamily: 'system-ui, sans-serif' }}>
          COLLECTIONS
        </h2>
        <div className="space-y-4">
          {featured.map((collection, i) => (
            <div key={i} className="relative overflow-hidden rounded-2xl"
                 style={{ backgroundColor: colors.saugePale }}>
              <div className="p-5">
                <p className="text-xs tracking-wider mb-2 opacity-70"
                   style={{ color: colors.blanc }}>
                  {collection.region.toUpperCase()}
                </p>
                <h3 className="text-xl mb-3"
                    style={{ color: colors.blanc, fontFamily: 'Georgia, serif' }}>
                  {collection.name}
                </h3>
                <div className="flex gap-4 text-xs" style={{ color: colors.blanc, opacity: 0.8 }}>
                  <span>{collection.guides} guides</span>
                  <span>·</span>
                  <span>{collection.places} lieux</span>
                </div>
              </div>
              {/* Motif décoratif */}
              <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full opacity-20"
                   style={{ backgroundColor: colors.blanc }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================
// Application Principale
// ============================================
export default function InheritApp() {
  const [screen, setScreen] = useState('splash');
  const [activeTab, setActiveTab] = useState('explore');
  const [showGuideProfile, setShowGuideProfile] = useState(false);
  const [destination, setDestination] = useState(null); // Destination sélectionnée depuis la carte
  
  const handleEnter = () => {
    setScreen('main');
  };
  
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setShowGuideProfile(false);
  };
  
  const handleSelectCheckpoint = (checkpoint) => {
    // Définir la destination avec toutes les données du checkpoint
    setDestination({
      id: checkpoint.id,
      name: checkpoint.name,
      type: checkpoint.type,
      latitude: checkpoint.latitude,
      longitude: checkpoint.longitude,
      ville: checkpoint.ville,
      distance: checkpoint.distance,
      indice: checkpoint.indice,
      description: checkpoint.description,
      // Données par défaut pour l'affichage
      guide: "Guide Local",
      hint: checkpoint.indice || checkpoint.description || "Suivez la boussole pour découvrir ce lieu secret...",
    });
    // Rediriger vers Explore (boussole)
    setActiveTab('explore');
  };
  
  const renderMainContent = () => {
    if (showGuideProfile) {
      return <GuideProfileScreen onBack={() => setShowGuideProfile(false)} />;
    }
    
    switch (activeTab) {
      case 'explore':
        return (
          <CompassScreen 
            destination={destination} 
            onSelectPlace={() => setShowGuideProfile(true)}
            onClearDestination={() => setDestination(null)}
            onStartDrift={(place) => {
              setDestination({
                id: place.id,
                name: place.nom || place.name,
                type: place.categorie_nom || place.type,
                latitude: place.latitude,
                longitude: place.longitude,
                ville: place.ville,
                distance: place.distance,
                indice: place.indice,
                description: place.description,
                guide: place.guide_prenom ? `${place.guide_prenom} ${place.guide_nom}` : 'Guide Local',
                hint: place.indice || place.description || "Suivez la boussole pour découvrir ce lieu secret...",
              });
            }}
          />
        );
      case 'drifts':
        return (
          <DriftsScreen 
            onStartDrift={(drift) => {
              // Pour l'instant, on peut rediriger vers la carte ou afficher un message
              // Plus tard, on pourra implémenter la navigation de drift étape par étape
              setActiveTab('map');
            }}
          />
        );
      case 'map':
        return <MapScreen onSelectCheckpoint={handleSelectCheckpoint} />;
      case 'saved':
        return (
          <SavedScreen 
            onStartDrift={(place) => {
              setDestination({
                id: place.id,
                name: place.nom || place.name,
                type: place.categorie_nom || place.type,
                latitude: place.latitude,
                longitude: place.longitude,
                ville: place.ville,
                distance: place.distance,
                indice: place.indice,
                description: place.description,
                guide: place.guide_prenom ? `${place.guide_prenom} ${place.guide_nom}` : 'Guide Local',
                hint: place.indice || place.description || "Suivez la boussole pour découvrir ce lieu secret...",
              });
            }}
          />
        );
      case 'profile':
        return <GuideProfileScreen onBack={() => setActiveTab('explore')} />;
      default:
        return <CompassScreen destination={destination} />;
    }
  };
  
  return (
    <div className="w-full max-w-md mx-auto h-[812px] relative overflow-hidden rounded-3xl shadow-2xl"
         style={{ fontFamily: 'system-ui, sans-serif' }}>
      
      {screen === 'splash' ? (
        <SplashScreen onEnter={handleEnter} />
      ) : (
        <>
          {renderMainContent()}
          <BottomNav active={activeTab} onChange={handleTabChange} />
        </>
      )}
    </div>
  );
}
