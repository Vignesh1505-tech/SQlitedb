import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import CustomBtn from '../components/CustomBtn';
import { COLORS } from '../constant/colors';
import { useNavigation } from '@react-navigation/native';

const WelcomeScreen = () => {
  const navigation =useNavigation()
  return (
    <View style={styles.container}>
      <View style={styles.illustrationWrapper}>
        <Image
          source={require('../../Asset/Group_1432.png')} // Replace with your image path
          style={styles.illustration}
          resizeMode="contain"
        />
      </View>
      <View style={{ paddingHorizontal: 20 }}>
        <View style={styles.textWrapper}>
          <Text style={styles.title}>Student</Text>
          <Text style={styles.title}>App...</Text>
        </View>
        <View style={{marginVertical:50,marginHorizontal:10}}>
<TouchableOpacity style={styles.mainBtn} onPress={() => navigation.navigate("Signin")}>
            <Text style={styles.btnTxt}>LOG IN</Text>
          </TouchableOpacity></View>
          <View style={{flexDirection:"row",justifyContent:"center",alignItems:"center",gap:5}}>
          <Text style={styles.signupText}>
            Don't have an account?      
          </Text>
             <TouchableOpacity onPress={()=>navigation.navigate("SignUp")}>
 <Text style={styles.signupLink}>SignUp</Text>
 </TouchableOpacity>
          </View>
      </View>
    </View>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  illustrationWrapper: {
    width: '100%',
    height: '50%',
    top: -35,
    left: 0,
    position: 'relative',
  },
  illustration: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  textWrapper: {
    alignItems: 'flex-start',
    marginVertical: 10,
    marginHorizontal:20
  },
  title: {
    fontSize: 50,
    fontWeight: '700',
    color: COLORS.primary,
    fontFamily: 'Roboto-Regular',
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
  signupText: {
    color: '#5F9EA0',
    fontSize: 14,
    textAlign: 'center',
    justifyContent:"center",
    alignItems:"center",
        fontFamily: 'Roboto-Regular',

  },
  signupLink: {
    fontWeight: '700',
    color: COLORS.primary,
        fontFamily: 'Roboto-Regular',

  },
});
