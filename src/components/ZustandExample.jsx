import { View, Text, Button } from 'react-native'
import React from 'react'
import { useZustandStore } from '../zustand/zstore';

const ZustandExample = () => {
    const {count, increment, decrement} = useZustandStore();
  return (
    <View style={{flex:1, justifyContent:'center'}}>
      <Text style={{fontSize:30}}> Count: {count}</Text>
      <Button title='Increment' onPress={increment}/>
      <Button title='Decrement' onPress={decrement}/>
    </View>
  )
}

export default ZustandExample