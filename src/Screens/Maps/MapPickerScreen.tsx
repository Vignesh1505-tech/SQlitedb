import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  View, StyleSheet, SafeAreaView, Text,
  TouchableOpacity, PermissionsAndroid, Platform,
  Alert, Linking, Image, ActivityIndicator
} from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import { WebView } from 'react-native-webview';
import { COLORS } from '../../theme';

export default function MapPickerScreen({ route, navigation }) {
  const { setloc,coord } = route.params;
  const webViewRef = useRef(null);
  const [coords, setCoords] = useState(null);
  const [loading, setLoading] = useState(true);
  const watchId = useRef(null);
  const permissionGranted = useRef(false);


console.log(coord)
  const requestLocationPermission = useCallback(async () => {
    if (permissionGranted.current) return true;
    if (Platform.OS !== 'android') {
      permissionGranted.current = true;
      return true;
    }
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      {
        title: 'Location Permission Required',
        message: 'We need your location to center the map.',
        buttonPositive: 'OK',
      }
    );
    permissionGranted.current = granted === PermissionsAndroid.RESULTS.GRANTED;
    if (!permissionGranted.current) {
      Alert.alert('Permission denied', 'Location access is required');
    }
    return permissionGranted.current;
  }, []);

  const sendToWebView = useCallback((lat, lng) => {
    if (webViewRef.current) {
      webViewRef.current.injectJavaScript(`
        marker.setLatLng([${lat},${lng}]);
        map.setView([${lat},${lng}],15);
        window.ReactNativeWebView.postMessage(JSON.stringify({ lat:${lat}, lng:${lng} }));
        true;
      `);
    }
  }, []);

  const getUserLocation = useCallback(async () => {
    if (!await requestLocationPermission()) return;
    setLoading(true);
    Geolocation.getCurrentPosition(
      pos => {
        const { latitude, longitude } = pos.coords;
        setCoords({ lat: latitude, lng: longitude });
        sendToWebView(latitude, longitude);
        setLoading(false);
      },
      err => {
        console.log('Location error:', err);
        setLoading(false);
        if (err.code === 2) {
          Alert.alert(
            'Enable Location Services',
            'Turn on GPS in settings.',
            [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Open Settings', onPress: () => Linking.openSettings() },
            ]
          );
        } else {
          Alert.alert('Error', err.message);
        }
      },
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 10000 }
    );
  }, [requestLocationPermission, sendToWebView]);
  useEffect(() => {
    getUserLocation();
    watchId.current = Geolocation.watchPosition(
      pos => {
        const { latitude, longitude } = pos.coords;
        setCoords({ lat: latitude, lng: longitude });
        sendToWebView(latitude, longitude);
      },
      err => console.log('Watch error:', err),
      { enableHighAccuracy: false, distanceFilter: 25 }
    );
    return () => {
      if (watchId.current !== null) Geolocation.clearWatch(watchId.current);
    };
  }, [getUserLocation, sendToWebView]);

  const onMessage = useCallback(e => {
    try {
      const { lat, lng } = JSON.parse(e.nativeEvent.data);
      setCoords({ lat, lng });
    } catch { }
  }, []);

  const handleAdd = () => {
    if (coords) {
      setloc(coords);
      navigation.goBack();
    } else {
      Alert.alert('Select a location first.');
    }
  };

  const pickerHtml = `
    <!DOCTYPE html><html><head>
      <meta name="viewport" content="initial-scale=1.0">
      <link rel="stylesheet" href="https://unpkg.com/leaflet/dist/leaflet.css"/>
      <style>html,body,#map{height:100%;margin:0;padding:0}</style>
    </head><body>
      <div id="map"></div>
      <script src="https://unpkg.com/leaflet/dist/leaflet.js"></script>
      <script>
        const map = L.map('map').setView([20.5937,78.9629],5);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19}).addTo(map);
        const marker = L.marker([20.5937,78.9629],{draggable:true}).addTo(map);
        marker.on('dragend', e => {
          const { lat, lng } = e.target.getLatLng();
          window.ReactNativeWebView.postMessage(JSON.stringify({lat, lng}));
        });
      </script>
    </body></html>`;


    return (
    <SafeAreaView style={styles.root}>
      <WebView
        ref={webViewRef}
        originWhitelist={['*']}
        source={{ html: pickerHtml }}
        style={styles.webview}
        javaScriptEnabled
        onMessage={onMessage}
      />
      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={{ marginTop: 10, color: COLORS.primary }}>
            Fetching your location...
          </Text>
        </View>
      )}
      <TouchableOpacity style={styles.btn} onPress={getUserLocation}>
        <Image source={require("../../../Asset/Location.png")} style={{ width: 50, height: 50 }} />
      </TouchableOpacity>
      <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
        <Text style={styles.btnTxt}>ADD</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff' },
  webview: { flex: 1 },
  loadingOverlay: {
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: '#ffffffcc',
    justifyContent: 'center', alignItems: 'center', zIndex: 10,
  },
  btn: {
    position: 'absolute', bottom: '20%', right: 30,
  },
  addBtn: {
    position: 'absolute', bottom: 50, left: 50,
    width: '80%', backgroundColor: COLORS.primary,
    padding: 14, borderRadius: 40, alignItems: 'center',
  },
  btnTxt: { color: COLORS.white, fontSize: 16, fontWeight: 'bold' },
});


