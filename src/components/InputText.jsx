import { View, Text, TextInput, Button } from 'react-native'
import React,{useState} from 'react'

const InputText = () => {
    const [name, setName] = useState('');
  return (
    <View>
       <Text style={{fontSize:30,margin:10}}>User Name:{name}</Text>
       <TextInput style={{fontSize:20,borderWidth:3,borderColor:'red',margin:5}} 
       value={name} placeholder='Enter Your Name' onChangeText={(data)=>setName(data)}/>
       <Button title='Clear'onPress={()=>setName("")}/>
    </View>
  )
}

export default InputText