// App.js
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Alert, PermissionsAndroid, Platform } from 'react-native';

import WelcomeScreen from './src/Screens/WelcomeScreen';
import Signin from './src/Screens/Singin';
import Signup from './src/Screens/Signup';
import HomeScreen from './src/Screens/Home';
import Form from './src/Screens/Form';
import MapPickerScreen from './src/Screens/Maps/MapPickerScreen';
import MapMarkersScreen from './src/Screens/Maps/MapListScreen';
import ViewStudent from './src/Screens/ViewStudent';

import { createTables } from './src/db';
import { COLORS } from './src/theme';
import { RootStackParamList } from './src/constant/types';



const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const permissionGranted = React.useRef(false);

  // Request location permission (Android)
  const requestLocationPermission = React.useCallback(async () => {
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

  React.useEffect(() => {
    createTables();
    requestLocationPermission();
  }, [requestLocationPermission]);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Welcome">
        <Stack.Screen options={{ headerShown: false }} name="Welcome" component={WelcomeScreen} />
        <Stack.Screen options={{ headerShown: false }} name="Signin" component={Signin} />
        <Stack.Screen options={{ headerShown: false }} name="SignUp" component={Signup} />
        <Stack.Screen options={{ headerShown: false }} name="Home" component={HomeScreen} />

        <Stack.Screen
          options={{
            headerTitle: 'Add Data',
            headerTintColor: '#fff',
            headerStyle: { backgroundColor: COLORS.primary },
            headerShadowVisible: true,
          }}
          name="Form"
          component={Form}
        />

        <Stack.Screen
          options={{
            headerTitle: 'Add Location',
            headerTintColor: '#fff',
            headerStyle: { backgroundColor: COLORS.primary },
            headerShadowVisible: true,
          }}
          name="MapPicker"
          component={MapPickerScreen}
        />

        <Stack.Screen
          options={{
            headerTitle: 'Map View',
            headerTintColor: '#fff',
            headerStyle: { backgroundColor: COLORS.primary },
            headerShadowVisible: true,
          }}
          name="MapList"
          component={MapMarkersScreen}
        />

        <Stack.Screen
          options={{
            headerTitle: 'View Data',
            headerTintColor: '#fff',
            headerStyle: { backgroundColor: COLORS.primary },
            headerShadowVisible: true,
          }}
          name="ViewData"
          component={ViewStudent}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
