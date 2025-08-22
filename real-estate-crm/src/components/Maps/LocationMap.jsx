import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Custom marker icon
const propertyIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/619/619034.png', // house icon
  iconSize: [35, 35],
  iconAnchor: [17, 35],
  popupAnchor: [0, -35],
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
  shadowSize: [41, 41],
  shadowAnchor: [14, 41],
});

const LocationMap = ({ position, title, city, price }) => {
  if (!position || position.length !== 2) {
    return (
      <div className="bg-gray-100 dark:bg-gray-700 p-6 rounded-lg text-center text-gray-500 dark:text-gray-400">
        No location data available.
      </div>
    );
  }

  const [lat, lng] = position;

  return (
    <div className="w-full h-96 rounded-lg shadow-md overflow-hidden">
      <MapContainer center={[lat, lng]} zoom={13} scrollWheelZoom={true} className="w-full h-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[lat, lng]} icon={propertyIcon}>
          <Popup>
            <div className="space-y-1">
              <h3 className="font-semibold text-gray-800 dark:text-gray-200">{title}</h3>
              {city && <p className="text-sm text-gray-600 dark:text-gray-400">City: {city}</p>}
              {price && <p className="text-sm text-gray-600 dark:text-gray-400">Price: ${parseFloat(price).toLocaleString()}</p>}
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default LocationMap;
