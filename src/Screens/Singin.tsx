import React, { useState } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet, StatusBar, Image, TextInput, Alert, ToastAndroid } from 'react-native';
import { COLORS, SIZES } from '../theme';
import { useNavigation } from '@react-navigation/native';
import { loginUser } from '../db';

export default function Singin() {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const navigation =useNavigation()

  const handleChange = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleLogin = async () => {
  try {
    const user = await loginUser(formData.username, formData.password);
    if (user) {
      console.log('Login Success', user);
      navigation.navigate("Home")
      // Navigate to home or save session here
    } else {
       ToastAndroid.show('Invalid credentials', ToastAndroid.SHORT);
    }
  } catch (error) {
    console.error('Login Error:', error);
    ToastAndroid.show('Login failed!', ToastAndroid.SHORT);
  }
};

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      
      <View style={styles.hero}>
        <Image source={require("../../Asset/Group_41433.png")} style={{ width: "100%", height: "100%" }} />
      </View>

      <View style={{ width: "90%" }}>
        <View style={styles.card}>
          <Text style={styles.title}>SIGN IN</Text>

          <TextInput
            value={formData.username}
            onChangeText={(text) => handleChange('username', text)}
            placeholder='Username'
            placeholderTextColor={COLORS.muted}
            style={styles.inputField}
          />

          <TextInput
            value={formData.password}
            onChangeText={(text) => handleChange('password', text)}
            placeholder='Password'
            placeholderTextColor={COLORS.muted}
            style={styles.inputField}
            secureTextEntry
          />

          <TouchableOpacity style={{ alignSelf: 'flex-end', marginBottom: 12 }}>
            <Text style={{ color: COLORS.muted }}>Forget Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleLogin} style={styles.mainBtn} >
            <Text style={styles.btnTxt}>LOG IN</Text>
          </TouchableOpacity>
        </View>
      </View>

          <View style={{flexDirection:"row",justifyContent:"center",alignItems:"center",gap:5,marginTop:30}}>
        <Text style={styles.bottomLink}>Don't have an account? </Text>
          <TouchableOpacity onPress={()=>navigation.navigate("SignUp")}>
          <Text style={{ fontWeight: 'bold',color:COLORS.primary }}>SignUp</Text>
          </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    alignItems: 'center'
  },
  hero: {
    height: "40%",
    width: "100%"
  },
  card: {
    width: '100%',
    backgroundColor: '#CBE2E9',
    borderRadius: SIZES.radius,
    padding: SIZES.padding,
    marginTop: -15,
    elevation: 4
  },
  title: {
    fontSize: 28,
    color: COLORS.text,
    fontWeight: 'bold',
    marginBottom: 20
  },
  mainBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 40,
    alignItems: 'center',
    marginTop: 10
  },
  btnTxt: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold'
  },
  bottomLink: {
    color: COLORS.text
  },
  inputField: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.text,
    fontSize: 16,
    color: COLORS.text,
    marginBottom: 20,
    paddingVertical: 4
  },
});
