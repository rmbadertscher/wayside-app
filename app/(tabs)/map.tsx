import React from "react";
import { StyleSheet, View } from "react-native";
import MapView, { Marker } from "react-native-maps";

export default function MapScreen() {
  return (
  <View style={styles.container}>
    {location && (
      <MapView
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        initialRegion={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {/* Current location */}
        <Marker
          coordinate={{
            latitude: location.latitude,
            longitude: location.longitude,
          }}
          title="You are here"
          pinColor="blue"
        />

        {/* Example test markers */}
        <Marker
          coordinate={{ latitude: 40.4406, longitude: -79.9959 }}
          title="Downtown Pittsburgh"
          description="City center"
        />
        <Marker
          coordinate={{ latitude: 40.4432, longitude: -80.0000 }}
          title="Point State Park"
          description="Park at the confluence"
        />
        <Marker
          coordinate={{ latitude: 40.4481, longitude: -79.9529 }}
          title="CMU"
          description="Carnegie Mellon University"
        />
      </MapView>
    )}
  </View>
);

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
});


