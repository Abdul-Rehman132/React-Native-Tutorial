import { View, Text } from 'react-native'
import React, { useEffect } from 'react'

const Showchild = () => {
    useEffect(()=>{
      return()=>{
       console.log(' Child component unmounted');
      }
    },[]);
  return (
    <View>
      <Text style={{fontSize:30}}>Showchild</Text>
    </View>
  )
}

export default Showchild