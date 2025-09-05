import { View, Text, StyleSheet, Platform } from 'react-native'
import React from 'react'

const PlatformExample = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{
        Platform.OS ==='ios'?'WELLCOME IOS USER!':'WELLCOME ANDROID USER!'
        }
        </Text>
      <Text style={styles.text2}>{
        Platform.select({
            ios:'YOU ARE USING IOS DEVICES!',
            android:'YOU ARE USING ANDROID DEVICES!',
            macos:'YOU ARE USING MACOS DEVICES!'
        })
        }</Text>
    </View>
  )
}

export default PlatformExample;
const styles=StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:'blue'
    },
    text:{
        fontSize:20,
        fontWeight:Platform.OS==='ios'?'bold':'700',
        color:'#fff'
    },
      text2:{
        fontWeight:'600',
        color:Platform.OS ==='ios'?'#fff':'#0af338ff'
    },
})