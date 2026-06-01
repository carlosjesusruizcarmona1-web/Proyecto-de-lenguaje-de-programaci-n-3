import { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-routing-machine';

// Fix for default marker icons in React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

function RoutingControl({ routePoints, onDistanceCalculated }) {
  const map = useMap();
  const routingControlRef = useRef(null);

  useEffect(() => {
    if (!routePoints) return;

    if (routingControlRef.current) {
      map.removeControl(routingControlRef.current);
    }

    routingControlRef.current = L.Routing.control({
      waypoints: [
        L.latLng(routePoints.start[0], routePoints.start[1]),
        L.latLng(routePoints.end[0], routePoints.end[1])
      ],
      routeWhileDragging: false,
      show: false,
      addWaypoints: false,
      fitSelectedRoutes: true,
      lineOptions: {
        styles: [{ color: 'var(--text-color)', opacity: 0.8, weight: 6 }]
      }
    }).addTo(map);

    routingControlRef.current.on('routesfound', function(e) {
      const routes = e.routes;
      const distanceInKm = routes[0].summary.totalDistance / 1000;
      onDistanceCalculated(distanceInKm);
    });

    return () => {
      if (routingControlRef.current) {
        map.removeControl(routingControlRef.current);
      }
    };
  }, [map, routePoints, onDistanceCalculated]);

  return null;
}

export default function MapRoute({ onDistanceChange, manualDistanceMode, setManualDistanceMode, manualDistance, setManualDistance }) {
  const [position, setPosition] = useState([10.4806, -66.9036]); // Caracas center
  const [route, setRoute] = useState(null);

  const handleSimulateRoute = () => {
    setManualDistanceMode(false);
    // Petare to CCCT Chuao
    setRoute({
      start: [10.4815, -66.8117], // Petare
      end: [10.4862, -66.8528]    // CCCT Chuao
    });
  };

  const locateUser = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setPosition([pos.coords.latitude, pos.coords.longitude]);
        },
        (err) => {
          console.error("Error al obtener ubicación:", err);
          alert("No se pudo obtener la ubicación GPS.");
        }
      );
    }
  };

  return (
    <div className="card">
      <div className="header">
        <h2>Mapa y Ruta</h2>
      </div>

      <div className="mt-10 mb-10">
        <label>
          <input 
            type="checkbox" 
            checked={manualDistanceMode} 
            onChange={(e) => setManualDistanceMode(e.target.checked)} 
            style={{ width: 'auto', marginRight: '8px' }}
          />
          Introducir Distancia Manualmente
        </label>
      </div>

      {manualDistanceMode ? (
        <div>
          <label style={{ fontSize: '0.9rem' }}>Distancia (Km):</label>
          <input 
            type="number" 
            value={manualDistance} 
            onChange={(e) => {
              setManualDistance(e.target.value);
              onDistanceChange(parseFloat(e.target.value) || 0);
            }}
            placeholder="Ej. 15.5"
            step="0.1"
          />
        </div>
      ) : (
        <>
          <div className="flex-row mt-10">
            <button onClick={locateUser} style={{ flex: 1 }}>GPS</button>
            <button onClick={handleSimulateRoute} style={{ flex: 2 }}>Prueba: Petare -&gt; CCCT</button>
          </div>
          
          <div className="map-container">
            <MapContainer center={position} zoom={13} style={{ height: '100%', width: '100%' }}>
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={position} />
              {route && <RoutingControl routePoints={route} onDistanceCalculated={onDistanceChange} />}
            </MapContainer>
          </div>
        </>
      )}
    </div>
  );
}
