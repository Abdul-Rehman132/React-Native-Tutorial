import { View, Text, Button} from 'react-native'
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset } from '../redux/slice/CounterSlice'

const CounterRedux = () => {
    const count=useSelector((state)=>state.counter.count)
    const dispatch=useDispatch();
  return (
    <View style={{flex:1,justifyContent:'center'}}>
      <Text style={{fontSize:30}}>CounterRedux : {count}</Text>
      <Button title='Increment' onPress={()=>dispatch(increment())}/>
      <Button title='Decrement' onPress={()=>dispatch(decrement())}/>
      <Button title='Reset' onPress={()=>dispatch(reset())}/>
    </View>
  )
}

export default CounterRedux