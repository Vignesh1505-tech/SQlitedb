import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Image,
  TextInput,
  ToastAndroid,
} from 'react-native';
import { COLORS, SIZES } from '../theme';
import { useNavigation } from '@react-navigation/native';
import { insertUser } from '../db';

export default function Signup() {
  const [formData, setFormData] = useState({
    username: '',
    phone: '',
    password: '',
    confirmpwd: '',
  });

  const navigation = useNavigation();

  const handleChange = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleRegister = async () => {
    const { username, phone, password, confirmpwd } = formData;

    if (!username || !phone || !password || !confirmpwd) {
      ToastAndroid.show('Please fill all fields.', ToastAndroid.SHORT);
      return;
    }

    if (password !== confirmpwd) {
      ToastAndroid.show('Passwords do not match.', ToastAndroid.SHORT);
      return;
    }

    try {
      await insertUser({ username, phone, password });
      ToastAndroid.show('User registered successfully!', ToastAndroid.SHORT);
      navigation.navigate('Signin');
    } catch (error) {
        console.log(error)
      console.error('Registration Error:', error);
      ToastAndroid.show('Registration failed!', ToastAndroid.SHORT);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      <View style={styles.hero}>
        <Image source={require('../../Asset/Group_1434.png')} style={{ width: '100%', height: '100%' }} />
      </View>

      <View style={{ width: '90%' }}>
        <View style={styles.card}>
          <Text style={styles.title}>SIGN UP</Text>

          <TextInput
            value={formData.username}
            onChangeText={text => handleChange('username', text)}
            placeholder='Username'
            placeholderTextColor={COLORS.muted}
            style={styles.inputField}
          />

          <TextInput
            value={formData.phone}
            onChangeText={text => handleChange('phone', text)}
            placeholder='Phone No'
            placeholderTextColor={COLORS.muted}
            style={styles.inputField}
            keyboardType="phone-pad"
          />

          <TextInput
            value={formData.password}
            onChangeText={text => handleChange('password', text)}
            placeholder='Password'
            placeholderTextColor={COLORS.muted}
            style={styles.inputField}
            secureTextEntry
          />

          <TextInput
            value={formData.confirmpwd}
            onChangeText={text => handleChange('confirmpwd', text)}
            placeholder='Confirm Password'
            placeholderTextColor={COLORS.muted}
            style={styles.inputField}
            secureTextEntry
          />

          <TouchableOpacity style={styles.mainBtn} onPress={handleRegister}>
            <Text style={styles.btnTxt}>SIGN UP</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.bottom}>
        <Text style={styles.bottomLink}>Already have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Signin')}>
          <Text style={{ fontWeight: 'bold', color: COLORS.primary }}>Sign In</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white, alignItems: 'center' },
  hero: { height: '50%', width: '100%' },
  card: {
    width: '100%',
    backgroundColor: '#CBE2E9',
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    marginTop: -100,
    elevation: 4,
  },
  title: { fontSize: 28, color: COLORS.text, fontWeight: 'bold', marginBottom: 20 },
  inputField: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.text,
    fontSize: 16,
    color: COLORS.text,
    marginBottom: 20,
    paddingVertical: 4,
  },
  mainBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 40,
    alignItems: 'center',
    marginTop: 10,
  },
  btnTxt: { color: COLORS.white, fontSize: 16, fontWeight: 'bold' },
  bottom: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
    marginTop: 20,
  },
  bottomLink: { color: COLORS.muted },
});
