
import React from 'react';
import {
  SafeAreaView,
  StatusBar,
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Image,
} from 'react-native';
import { COLORS, SIZES } from '../theme';
import { CardButton } from '../components/common';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
    const navigation =useNavigation()
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      
      <ImageBackground
        source={require('../../Asset/Intersection_4.png')}
        style={styles.heroSection}
        resizeMode="cover"
      >
        <View style={styles.topBar}>
            <Image source={require("../../Asset/multimedia.png")} style={{width:20,height:20}}/>
          <View style={styles.circlePlaceholder} />
        </View>

        <Text style={styles.welcomeSmall}>Welcome to</Text>
        <Text style={styles.welcomeBig}>Student Database App</Text>

        <View style={styles.cardRow}>
          <CardButton
            iconName={require("../../Asset/Group_1435.png")}
            label="Add Student"
            onPress={() => navigation.navigate('Form')}
          />
          <CardButton
            iconName={require("../../Asset/Group_1436.png")}
            label="View Student"
            onPress={() => navigation.navigate('ViewData')}
          />
          <CardButton
            iconName={require("../../Asset/Group_1437.png")}
            label="Map View"
            onPress={() => navigation.navigate('MapList')}
          />
        </View>
      </ImageBackground>
 <Image source={require("../../Asset/Group_247.png")} style={{width:"70%",height:"30%",bottom:"15%",position:"absolute",alignSelf:"center"}}/>

    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  heroSection: {
    padding: SIZES.padding,
    paddingTop: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    flex:1,
    height:"50%"
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  circlePlaceholder: {
    height: 40,
    width: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    opacity: 0.8,
  },
  welcomeSmall: {
    fontSize: 18,
    color: COLORS.muted,
        fontFamily:"Roboto-Regular",
    marginTop: 20,
  },
  welcomeBig: {
    fontSize: 28,
    fontFamily:"Roboto-Regular",
    color: COLORS.white,
    marginBottom: 30,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    gap:10
    
  },
 
 
  bottomIllustration: {
    width: '100%',
    height: '35%',
    position: 'absolute',
    bottom: 0,
    opacity: 0.1,
  },
});

export default HomeScreen;
