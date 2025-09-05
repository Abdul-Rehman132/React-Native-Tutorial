import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native'
import React ,{useEffect, useState}from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage';

const Async_storage = () => {
    const [username,setUsername]=useState('');
    const [storagedUsername,setStoredUsername]=useState('');
    const saveData= async()=>{
        await AsyncStorage.setItem('username',username);
        setUsername('');
        alert('username Saved');
    };

    const getsaveData= async()=>{
       const saveusername= await AsyncStorage.getItem('username');
         if(saveusername){
            setStoredUsername(saveusername);
            }
        else{
            alert('Username Not found');
         }
    };

    const removeData= async()=>{
        await AsyncStorage.removeItem('username');
        setStoredUsername('');
        alert('username removed');
    };
    useEffect(()=>{
        getsaveData();
    },[]);
  return (
    <View style={styles.container}>
        <TextInput
        style={styles.input}
        placeholder='Enter username'
        value={username}
        onChangeText={setUsername}
        />
        <TouchableOpacity  style={styles.button} onPress={saveData}>
            <Text style={styles.buttonText}>Save Data</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={getsaveData}>
            <Text style={styles.buttonText}>Get Data</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={removeData}>
            <Text style={styles.buttonText}>Remove Data</Text>
        </TouchableOpacity>
        <View style={styles.modelContainer}>
      <Text style={styles.storedText}>Stored Username: {storagedUsername}</Text>
      </View>
    </View>
  )
}

export default Async_storage
const styles = StyleSheet.create({
   container:{
    flex:1,
    justifyContent:'center',
    backgroundColor:'#55d4deff',
   },
   input:{
    height:40,
    borderWidth:1,
    borderColor:'#000',
    borderRadius:10,
    paddingHorizontal:10,
    marginBottom:10,
    backgroundColor:'#fff',
    marginHorizontal:20,
    },
    button:{
        backgroundColor:'#6200EE',
        padding:10,
        borderRadius:15,
        marginVertical:5,
        evlation:5,
        marginHorizontal:20,
    },
    buttonText:{
        color:'#fff',
        fontSize:16,
        fontWeight:'bold',
        textAlign:'center',
    },
    storedText:{
        fontSize:18,
        fontWeight:'bold',
        color:'#040708ff',
        textAlign:'center',
    },
    modelContainer:{
        justifyContent:'center',
        width:'80%',
        backgroundColor:'#fff',
        borderRadius:20,
        paddingVertical:10,
        paddingHorizontal:10,
        marginHorizontal:40,
        alignItems:'center',
        elevation:5,
        marginTop:20,
    }

});