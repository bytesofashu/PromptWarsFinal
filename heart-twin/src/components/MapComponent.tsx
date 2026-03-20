'use client';

import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';

const containerStyle = {
  width: '100%',
  height: '300px'
};

const center = {
  lat: 40.7128,
  lng: -74.0060
};

export default function MapComponent() {
  return (
    <LoadScript googleMapsApiKey={process.env.NEXT_PUBLIC_MAPS_API_KEY || 'AIzaSyA-mock-key-for-maps'}>
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={12}
        options={{ disableDefaultUI: true }}
      >
        {/* Placeholder marker for nearest hospital/cardiologist */}
        <Marker position={center} title="Nearest Emergency Cardiology Center" />
      </GoogleMap>
    </LoadScript>
  );
}
