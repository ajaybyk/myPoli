import { Text } from '@react-navigation/elements';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Dimensions, Platform, StyleSheet, View } from 'react-native';

export default function MapScreen() {
  const [selectedPolygon, setSelectedPolygon] = useState<string | null>(null);
  /*const geoJsonData = require('C:\\Users\\ajayk\\BallotIQ\\app\\(tabs)\\countiesTest.json');*/
  const [GeoJsonData, setGeoJsonData] = useState<GeoJsonData | null>(null);;
  const [loading, setLoading] = useState(true);

  type GeoJsonFeature = {
    type: string;
    properties: {
      STATEFP: string;
      COUNTYFP: string;
      COUNTYNS: string;
      AFFGEOID: string;
      GEOID: string;
      NAME: string;
      LSAD: string;
      ALAND: number;
      AWATER: number;
    };
    geometry: {
      type: string;
      coordinates: number[][][] | number[][][][]; // Nested arrays of [longitude, latitude] pairs
    };
  };

  type GeoJsonData = {
    type: string;
    name: string;
    crs: {
      type: string;
      properties: {
        name: string;
      }
    }
    features: GeoJsonFeature [];
  };

  useEffect(() => {
    const fetchGeoJson = async () => {
      try {
        const data = await import('C:\\Users\\ajayk\\BallotIQ\\app\\(tabs)\\countiesTest.json');
        /*const data = await response.json();*/
        setGeoJsonData(data);
      } catch (error) {
        console.error('Error fetching GeoJSON data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGeoJson();
  }, []);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Loading Map Data...</Text>
      </View>
    );
  }

  if (!GeoJsonData) {
    return (
      <View style={styles.loader}>
        <Text>Error loading GeoJSON data.</Text>
      </View>
    );
  }

  if (Platform.OS === 'web') {
    // Uncomment this section if you want Leaflet for the web:
    /*
    const { MapContainer, TileLayer } = require('react-leaflet');
    require('leaflet/dist/leaflet.css');
    return (
      <div style={{ height: '100vh', width: '100%' }}>
        <MapContainer
          center={[37.7749, -122.4194]} // San Francisco
          zoom={13}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
        </MapContainer>
      </div>
    );
    */
  }

  const MapView = require('react-native-maps').default;
  const { Polygon } = require('react-native-maps');
  
  const features: GeoJsonFeature[] = GeoJsonData.features;

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 40.7484,
          longitude: -73.9857,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {/* Map over features to render polygons */}
        {features.map((feature, index) => (
          <Polygon
            key={index}
            coordinates={feature.geometry.coordinates.map((ring,index) =>
              ring.map(([lng, lat]) => ({
                latitude: lat,
                longitude: lng,
              }))
            )}
            strokeColor="rgb3a(12,0,130,1)"
            fillColor="rgba(12, 0, 130, 0.4)"
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }
});