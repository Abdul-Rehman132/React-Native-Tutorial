import { View, Text, TextInput, Button, Alert } from 'react-native'
import React, { useState } from 'react'
import axios from 'axios';

const Api_Delete = () => {
    const [formId,setformId]=useState();
    const deletehandle= async ()=>{
      try {
        const response= await axios.delete(`http://10.0.2.2:3000/student/${formId}`)
        Alert.alert('SUCCESS','DATA DELETED SUCCESSFULY')
        setformId('')

      } catch (error) {
        Alert.alert('ERROR','FAILED DELETED DATA')
      }
    }
  return (
    <View>
      <Text style={{fontSize:30,textAlign:'center',marginBottom:10}}>Api_Delete</Text>
      <TextInput
      placeholder='Enter Id'
      value={formId}
      onChangeText={(value)=>setformId(value)}
      />
      <Button title='Delete' onPress={deletehandle}/>
    </View>
  )
}

export default Api_Delete