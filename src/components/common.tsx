import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet, TextInput, Image} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import {COLORS, SIZES} from '../theme';

export const HeaderBar = ({title, navigation, canGoBack}) => (
  <View style={styles.headerBar}>
    {canGoBack ? (
      <TouchableOpacity onPress={navigation.goBack}>
        <Icon name="arrow-back" size={26} color={COLORS.white} />
      </TouchableOpacity>
    ) : (
      <View style={{width: 26}} />
    )}
    <Text style={styles.headerTitle}>{title}</Text>
    <View style={{width: 26}} />
  </View>
);

export const CardButton = ({iconName, label, onPress}) => (
  <TouchableOpacity style={styles.cardButton} activeOpacity={0.8} onPress={onPress}>
    <View style={styles.cardIconWrap}>
      {/* <Icon name={iconName} size={40} color={COLORS.white} /> */}
      <Image source={iconName} style={{width:40,height:40}}/>
    </View>
    <Text style={styles.cardLabel}>{label}</Text>
  </TouchableOpacity>
);



const styles = StyleSheet.create({
  headerBar: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 20,
    color: COLORS.white,
    fontWeight: 'bold',
  },
  cardButton: {
    width: 110,
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radius,
    alignItems: 'center',
    paddingVertical: 24,
    elevation: 4,
  },
  cardIconWrap: {
    height: 72,
    width: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  cardLabel: {
    textAlign: 'center',
    fontSize: 16,
    width:"60%",
    color: COLORS.text,
    fontWeight: '500',
    lineHeight: 20,
  },
  
});