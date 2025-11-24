'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Link from 'next/link';
import type { TreasuryAsset } from '../libb/dummy-treasury';
import { FaHeartbeat, FaExclamationTriangle, FaSkullCrossbones } from 'react-icons/fa';

// Fix default icon bug
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const getMarkerIcon = (condition: TreasuryAsset['condition']) => {
  const colorMap = {
    normal: '#10b981',      // green
    warning: '#f59e0b',     // yellow
    critical: '#ef4444',    // red
  };

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        background-color: ${colorMap[condition]};
        width: 30px;
        height: 30px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      "></div>
    `,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });
};

const ConditionIcon = ({ cond }: { cond: TreasuryAsset['condition'] }) => {
  if (cond === 'normal') return <FaHeartbeat className="text-green-500" />;
  if (cond === 'warning') return <FaExclamationTriangle className="text-yellow-500" />;
  return <FaSkullCrossbones className="text-red-500" />;
};

function MapController({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 11);
  }, [center, map]);
  return null;
}

export default function TreasuryMap({
  assets,
  selected,
}: {
  assets: TreasuryAsset[];
  selected?: string | null;
}) {
  const defaultCenter: [number, number] = [-6.2088, 106.8456];

  const selectedData = assets.find(a => a.id === selected);
  const mapCenter: [number, number] = selectedData
    ? [selectedData.location.lat, selectedData.location.lng]
    : defaultCenter;

  return (
    <MapContainer
      center={mapCenter}
      zoom={11}
      style={{ height: '100%', width: '100%' }}
      className="rounded-lg"
    >
      <MapController center={mapCenter} />

      <TileLayer
        attribution='Map data © OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {assets.map(asset => (
        <Marker
          key={asset.id}
          position={[asset.location.lat, asset.location.lng]}
          icon={getMarkerIcon(asset.condition)}
        >
          <Popup maxWidth={300}>
            <div className="p-2">

              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-lg">{asset.name}</h3>
                <ConditionIcon cond={asset.condition} />
              </div>

              <div className="space-y-2 text-sm">
                <div><strong>Category:</strong> {asset.category}</div>
                <div><strong>Health Score:</strong> {asset.healthScore}%</div>
                <div><strong>Updated:</strong> {asset.lastUpdate}</div>

                <div className="pt-2 border-t border-gray-200">
                  <strong>Sensors:</strong>

                  <ul className="text-xs mt-1 space-y-1">
                    {asset.sensors.traffic && <li>🚗 Traffic: {asset.sensors.traffic} / hour</li>}
                    {asset.sensors.vibration && <li>🌐 Vibration: {asset.sensors.vibration} m/s²</li>}
                    {asset.sensors.temperature && <li>🌡 Temp: {asset.sensors.temperature} °C</li>}
                    {asset.sensors.humidity && <li>💧 Humidity: {asset.sensors.humidity}%</li>}
                  </ul>
                </div>

                <div className="text-xs text-gray-500 mt-2">{asset.location.address}</div>
              </div>

              <Link
                href={`/treasury/${asset.id}`}
                className="mt-3 block w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-2 rounded-lg font-semibold transition"
              >
                View Details
              </Link>

            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}