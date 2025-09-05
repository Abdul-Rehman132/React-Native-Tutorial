import { View, Text, StyleSheet, TextInput, Button, Alert } from 'react-native'
import React, { useState } from 'react'
import axios from 'axios'

const Put_Api = () => {
    const [formData,setformData]=useState({Id:'',name:'',email:''})
    const handleInput=(feild,value)=>{
        setformData({...formData,[feild]:value})
    }
    const handleupdate= async ()=>{
       try {
        const response = await axios.patch(`http://10.0.2.2:3000/student/${formData.Id}`,{
           ...formData.name && {name:formData.name},
          ...formData.email && {email:formData.email}
        });
        Alert.alert('Success','Updated Data Successfully')
        setformData({Id:'',name:'',email:''})
       } catch (error) {
        Alert.alert('Error','Failed Data Updated')
       }
    }
  return (
    <View style={styles.container}>
      <Text style={styles.Heading}>Patch_Api</Text>
      <TextInput
      style={styles.input}
        placeholder='Enter Id'
        value={formData.Id}
        onChangeText={(value)=>handleInput('Id',value)}
      />
       <TextInput
        style={styles.input}
        placeholder='Enter Name'
        value={formData.name}
        onChangeText={(value)=>handleInput('name',value)}
      />
       <TextInput
        style={styles.input}
        placeholder='Enter Email'
        value={formData.email}
        onChangeText={(value)=>handleInput('email',value)}
      />
      <Button title='Update' onPress={handleupdate}/>
    </View>
  )
}

export default Put_Api
const styles=StyleSheet.create({
  container:{
     flex:1,
     justifyContent:'center',
     backgroundColor:'#333'
  },
    Heading:{
        fontSize:30,
        textAlign:'center',
        fontWeight:'bold',
        color:'#fff',
        marginBottom:10,
        elevation:5,
        shadowColor:'#333',
    },
    input:{
      borderColor:'#f0f0f0',
      backgroundColor:'#fff',
      borderWidth:1,
      borderRadius:10,
      padding:8,
      margin:8,
      elevation:5
    }
})