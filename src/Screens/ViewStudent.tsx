import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, SafeAreaView, Image, TouchableOpacity } from 'react-native';
import { getAllStudents } from '../db';
import { COLORS } from '../theme';
import { useNavigation } from '@react-navigation/native';

export default function ViewStudent() {
  const [students, setStudents] = useState([]);
const navigation= useNavigation()
  useEffect(() => {
    const fetchStudents = async () => {
      const data = await getAllStudents();
    console.log(data)
      setStudents(data);
    };
    fetchStudents();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1,backgroundColor:"#fff" }}>
      <FlatList
        data={students}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={()=>navigation.navigate("MapList",{studentId:item.id})} style={{ flexDirection:"row",padding: 10, backgroundColor:COLORS.surface,margin:10,alignItems:"center",justifyContent:"space-between" }}>
<Image source={{ uri: item.profilePic }} style={{width:70,height:70,borderRadius:50}} />
<View style={{marginHorizontal:20}}>
            <Text style={{ fontSize: 18, fontWeight: 'bold' }}>{item.name}</Text>
            <Text> {item.class}-{item.section}/{item.schoolName}</Text>
            
            </View>
            <View style={{backgroundColor:COLORS.primary,width:50,height:50,justifyContent:"center",alignItems:"center",borderRadius:50}}>
            <Image source={require("../../Asset/trajectory.png")} style={{width:15,height:10}}/>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}