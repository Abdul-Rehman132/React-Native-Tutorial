import { View, Text } from 'react-native'
import React,{createContext, useState} from 'react'
import FirstChild from './FirstChild'

export const CounterContext=createContext();
//Create Context, Provider, Consumer,  useContext
const Parent = () => {
    const [count,setCount]=useState(0);
    const increment=()=>{
        setCount(count+1);
    }
  return (
    <CounterContext.Provider value={{count,increment}}>
          <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
            <FirstChild/>
          </View>
    </CounterContext.Provider>
  )
}

export default Parent