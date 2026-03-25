import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const DIVISION_COLORS = {
  'NCAA-D1': '#C41E3A', 'NCAA-D2': '#007BFF', 'NCAA-D3': '#28A745',
  'NAIA': '#E09200', 'CCCAA': '#17A2B8',
};

function divIcon(division) {
  const color = DIVISION_COLORS[division] || '#888';
  return L.divIcon({
    html: `<svg width="14" height="14" viewBox="0 0 14 14"><circle cx="7" cy="7" r="6" fill="${color}" stroke="white" stroke-width="1.5"/></svg>`,
    className: '',
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  });
}

function Stars({ rating }) {
  return Array.from({length:5},(_,i) => (
    <span key={i} style={{color: i < rating ? '#FFD700':'#3A3A3A'}}>★</span>
  ));
}

// Invalidates map size when schools change (tab visibility changes)
function MapResizer({ schools }) {
  const map = useMap();
  useEffect(() => {
    setTimeout(() => map.invalidateSize(), 100);
  }, [schools.length, map]);
  return null;
}

export default function MapView({ schools, onTrack }) {
  return (
    <div style={{flex:1,position:'relative',minHeight:'400px'}}>
      <MapContainer
        center={[33.8536, -118.1359]}
        zoom={9}
        style={{position:'absolute',top:0,left:0,right:0,bottom:0}}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        <MapResizer schools={schools} />
        {schools.filter(s => s.lat && s.lng).map(school => (
          <Marker key={school.id} position={[school.lat, school.lng]} icon={divIcon(school.division)}>
            <Popup>
              <div className="map-popup">
                <div className="map-popup-name">{school.name}</div>
                <div className="map-popup-city">{school.city} · {school.distanceFromLakewood} mi</div>
                <div className="map-popup-ratings">
                  <span>🏀 <Stars rating={school.basketballRating} /></span>
                  <span>⚾ <Stars rating={school.baseballRating} /></span>
                </div>
                <button className="map-popup-btn" onClick={() => onTrack(school.id)}>
                  Track Application
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
