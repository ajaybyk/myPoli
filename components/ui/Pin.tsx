import React from 'react';
import { Marker } from 'react-native-maps';

const Pin = ({ site, onPress }) => {
  return (
    <Marker
      coordinate={site.coordinates}
      title={site.name}
      description={site.address}
      onPress={() => onPress(site)}
    />
  );
};

export default Pin;