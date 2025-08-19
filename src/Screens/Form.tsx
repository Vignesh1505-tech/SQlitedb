import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  KeyboardAvoidingView,
  SafeAreaView,
  Platform,
  ToastAndroid,
  Alert,
} from 'react-native';
import { launchCamera } from 'react-native-image-picker';
import { Picker } from '@react-native-picker/picker';
import { COLORS } from '../constant/colors';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useNavigation } from '@react-navigation/native';
import MapView, { Marker } from 'react-native-maps';
import { insertStudent } from '../db';


export default function Form() {
  const [formData, setFormData] = useState({
    name: '',
    class: '',
    section: '',
    schoolName: '',
    gender: '',
    dob: '',
    bloodGroup: '',
    profilePic:null,
    fatherName: '',
    motherName: '',
    contact: '',
    address1: '',
    address2: '',
    city: '',
    state: '',
    zip: '',
    emergencyContact: '',
    location:null
  });

  const [photo, setPhoto] = useState(null);
    const [showDatePicker, setShowDatePicker] = useState(false);
  const [date, setDate] = useState(new Date());
  const [loc,setloc]=useState(null)

 

  useEffect(() => {
  if (loc) {
    setFormData(prev => ({ ...prev, location: loc }));
  }
}, [loc]);

const navigation =useNavigation()

 

  const handleCameraLaunch = async () => {
    const result = await launchCamera({ mediaType: 'photo', cameraType: 'back' });
    if (result.assets && result.assets.length > 0) {
      setPhoto(result.assets[0].uri);
              setFormData({ ...formData, profilePic: result.assets[0].uri });
    }
  };



   const handleDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      const formatted = selectedDate.toLocaleDateString('en-GB'); // DD/MM/YYYY
      setDate(selectedDate);
      handleChange('dob', formatted);
    }
  };


  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
  const { name, profilePic, location } = formData;

  console.log("mmee",location)
  // Validate required fields
  if (!name?.trim()) {
    return ToastAndroid.show('Please enter a name.',ToastAndroid.SHORT);
  }
  if (!profilePic) {
    return ToastAndroid.show('Please take a profile photo.',ToastAndroid.SHORT);
  }
  if (!location?.lat || !location?.lng) {
    return ToastAndroid.show('Please select a location.',ToastAndroid.SHORT);
  }

  // If valid, proceed to insert
  try {
    await insertStudent({
      ...formData,
      schoolName: formData.schoolName || '',
      gender: formData.gender || '',
      dob: formData.dob || '',
      bloodGroup: formData.bloodGroup || '',
      fatherName: formData.fatherName || '',
      motherName: formData.motherName || '',
      contact: formData.contact || '',
      address1: formData.address1 || '',
      address2: formData.address2 || '',
      city: formData.city || '',
      state: formData.state || '',
      zip: formData.zip || '',
      emergencyContact: formData.emergencyContact || '',
      location: JSON.stringify(formData.location), // storing as string
    });

    ToastAndroid.show('Student saved!',ToastAndroid.SHORT);
    navigation.goBack(); // optional
  } catch (error) {
    console.error('Insertion error', error);
    ToastAndroid.show('Failed to save student.',ToastAndroid.SHORT);
  }
};


  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
  <KeyboardAvoidingView
    behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    style={{ flex: 1 }}
  >

    <ScrollView       keyboardShouldPersistTaps="handled"
 contentContainerStyle={styles.container}>
      {/* Image upload */}
      <TouchableOpacity onPress={handleCameraLaunch} style={styles.imageContainer}>
        {photo ? (
          <Image source={{ uri: photo }} style={styles.photo} />
        ) : (
          <View style={styles.placeholder}>
            <Image source={require("../../Asset/Group_1379.png")} style={{width:"100%",height:"100%"}}/>
          </View>
        )}
        <View style={styles.cameraIcon}>
                        <Image source={require("../../Asset/interface_(6).png")} style={{width:"100%",height:"100%"}}/>
        </View>
      </TouchableOpacity>

      <Input label="Name" value={formData.name} onChangeText={val => handleChange('name', val)} />

      {/* Dropdowns */}
      <View style={styles.row}>
        <Dropdown
          label="Class"
          selectedValue={formData.class}
          items={['1','2','3','4','5','6', '7', '8','9','10','11','12']}
          onValueChange={val => handleChange('class', val)}
        />
        <Dropdown
          label="Section"
          selectedValue={formData.section}
          
          items={['A', 'B', 'C']}
          onValueChange={val => handleChange('section', val)}
        />
      </View>

      <Input label="School name" value={formData.schoolName} onChangeText={val => handleChange('schoolName', val)} />

      {/* Gender */}
      <View style={{flexDirection:"row",justifyContent:"space-evenly",alignItems:"center",marginBottom:16}}>
      <Text style={{color:COLORS.surface,fontFamily:"Roboto-Regular"}}>Gender :</Text>
        {['Male', 'Female'].map(gender => (
          <TouchableOpacity
            key={gender}
            style={styles.radioContainer}
            onPress={() => handleChange('gender', gender)}
          >
            <View style={[styles.outerCircle, formData.gender === gender && styles.outerCircleSelected]}>
              {formData.gender === gender && <View style={styles.innerCircle} />}
            </View>
            <Text style={{color:COLORS.primary,fontFamily:"Roboto-Regular",fontWeight:"700"}}>{gender}</Text>
          </TouchableOpacity>
        ))}
</View>
<View style={styles.dateField}>
<Text style={styles.label}>DOB</Text>
      <TouchableOpacity
        onPress={() => setShowDatePicker(true)}
        style={{flexDirection:"row",justifyContent:"space-between",alignItems:"center"}}
      >
        <Text style={{ color: formData.dob ? '#000' : '#aaa' }}>
          {formData.dob || '--/--/----'}
        </Text>
        <Image source={require("../../Asset/calendar.png")}/>
      </TouchableOpacity>
      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          maximumDate={new Date()}
          onChange={handleDateChange}
        />
      )}
      </View>
           <Input label="Blood Group" value={formData.bloodGroup} onChangeText={val => handleChange('bloodGroup', val)} />
      <Input label="Father's name" value={formData.fatherName} onChangeText={val => handleChange('fatherName', val)} />
      <Input label="Mother's name" value={formData.motherName} onChangeText={val => handleChange('motherName', val)} />
      <Input label="Parent's contact no" value={formData.contact} onChangeText={val => handleChange('contact', val)} />
      <Input label="Address 1" value={formData.address1} onChangeText={val => handleChange('address1', val)} />
      <Input label="Address 2" value={formData.address2} onChangeText={val => handleChange('address2', val)} />
      <Input label="City" value={formData.city} onChangeText={val => handleChange('city', val)} />
      <Input label="State" value={formData.state} onChangeText={val => handleChange('state', val)} />
      <Input label="Zip" value={formData.zip} onChangeText={val => handleChange('zip', val)} />
      <Input label="Emergency contact no." value={formData.emergencyContact} onChangeText={val => handleChange('emergencyContact', val)} />
<View style={styles.input}>
<Text style={styles.label}>Add Location</Text>
<TouchableOpacity onPress={()=>navigation.navigate("MapPicker",{setloc:setloc,loc:loc})} style={{flexDirection:"row",gap:10,alignItems:"center"}}>
<Image source={require("../../Asset/Group_1437.png")} style={{width:30,height:30}}/>
{!loc?<Text style={{color:COLORS.surface}}>Click here to get Your location</Text>:<Text style={{color:COLORS.surface}}>Click here to Update Your location</Text>
}</TouchableOpacity>
</View>
 {loc && (
        <View style={{width:"100%",height:200 , marginTop: 2 }}>
            {console.log(loc)}
          <MapView
          style={{flex:1}}
          showsUserLocation
            initialRegion={{
              latitude: loc?.lat,
              longitude: loc?.lng,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
          >
            <Marker coordinate={{ latitude: loc?.lat, longitude: loc?.lng }} />
          </MapView>
        </View>
      )}
      <TouchableOpacity onPress={handleSubmit} style={styles.submitBtn}>
        <Text style={styles.submitText}>SUBMIT</Text>
      </TouchableOpacity>
    </ScrollView>
    </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/* Subcomponents */
const Input = ({ label, ...props }) => (
  <View style={styles.inputGroup}>
    <Text style={styles.label}>{label}</Text>
    <TextInput {...props} style={styles.input} placeholderTextColor="#999" />
  </View>
);

const Dropdown = ({ label, selectedValue, items, onValueChange }) => (
  <View style={[styles.inputGroup, { flex: 1 }]}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.dropdown}>
      <Picker  dropdownIconColor={COLORS.primary} selectedValue={selectedValue} onValueChange={onValueChange}>
        <Picker.Item style={{color:"#000",backgroundColor:"#fff"}} label="Select" value="" />
        {items.map(item => (
          <Picker.Item style={{color:"#000",backgroundColor:"#fff"}} key={item} label={item} value={item} />
        ))}
      </Picker>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexGrow:1,
    padding: 16,
    paddingBottom:50,
    backgroundColor: '#fff',
  },
  imageContainer: {
    alignSelf: 'center',
    marginBottom: 16,
    position: 'relative',
  },
  placeholder: {
    height: 100,
    width: 100,
    borderRadius: 50,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#2d6d6d',
  },
  photo: {
    height: 100,
    width: 100,
    borderRadius: 50,
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 5,
    right: 0,
    height: 20,
    width: 20,
    borderRadius: 14,
  },
  inputGroup: {
    marginBottom: 14,
  },
  label: {
    color: COLORS.surface,
    marginBottom: 4,
    position:"absolute",
    top:-10,
    left:10,
    paddingHorizontal:5,
    backgroundColor:"#fff",
    zIndex:50,
    fontWeight: '400',
  },
   dateField: {
    borderWidth: 1,
    borderColor: COLORS.muted,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 10,
    marginBottom:16,
    fontSize: 16,
    color: '#000',
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.muted,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 10,
    fontSize: 16,
    color: '#000',
  },
  dropdown: {
    borderWidth: 1,
    borderColor: COLORS.muted,
    borderRadius: 6,
  },
  
  radioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  outerCircle: {
    height: 18,
    width: 18,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#2d6d6d',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  outerCircleSelected: {
    borderColor: '#2d6d6d',
  },
  innerCircle: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: '#2d6d6d',
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 12,
  },
  submitBtn: {
    backgroundColor: '#065e5e',
    borderRadius: 24,
    marginTop:16,
    alignItems: 'center',
    justifyContent:"center",
    width:"100%",
    height:40
  },
  submitText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
