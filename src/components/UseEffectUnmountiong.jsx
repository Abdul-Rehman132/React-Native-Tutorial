import { View, Text, Button } from 'react-native'
import React,{useState} from 'react'
import Showchild from './Showchild'

const UseEffectUnmountiong = () => {
    const [showChild,setChild] = useState(true)
  return (
    <View>
      <Text style={{fontSize:30,marginTop:10}}>UseEffectUnmountiong</Text>
      {
        showChild?<Showchild/>:null
      }
      <Button title='Toggle' onPress={()=>setChild(!showChild)}/>
    </View>
  )
}

export default UseEffectUnmountiong