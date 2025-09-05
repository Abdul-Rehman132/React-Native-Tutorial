import { View, Text, Button } from 'react-native'
import React ,{ useState } from 'react';

//Dont auto call the setname function bcz use arrow function
//Dont use the setname function in the return statement
const UseStateHook = () => {
    const [fname, setFname] = useState('Pizza');
  return (
    <View>
      <Text style={{fontSize:40}}>UseStateHook</Text>
      <Text style={{fontSize:30}}>Food Name:{fname}</Text>
      <Button title="Press" onPress={() => setFname('Burger')}/>
    </View>
  )
}

export default UseStateHook