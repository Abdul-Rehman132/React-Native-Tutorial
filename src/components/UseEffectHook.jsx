import { View, Text,Button } from 'react-native'
import React,{useEffect, useState}from 'react'

const UseEffectHook = () => {
    const [count, setCount] = useState(1);
    useEffect(() => {
       console.log("useEffect called");
    },[]);
  return (
    <View>
      <Text style={{fontSize:30,marginTop:15}}>UseEffectHook</Text>
       <Text style={{fontSize:30}}>Count:{count}</Text>
       <Button  title='counter' onPress={() => setCount(count + 1)}/>
    </View>
  )
}

export default UseEffectHook