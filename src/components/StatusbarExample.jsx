import { View, Text, StatusBar,StyleSheet } from 'react-native'
import React from 'react'
const StatusbarExample = () => {
  return (
    <View style={styles.container}>
        <StatusBar
          barStyle={"dark-content"}
            backgroundColor="rgba(0,0,0,0.5)"
            hidden={false}
            translucent={true}
            networkActivityIndicatorVisible={true}
            animated={true}
        />
      <Text style={styles.text}>StatusbarExample</Text>
    </View>
  )
}

export default StatusbarExample
const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:'#6200Fe',
    },
    text:{
        fontSize:20,
        marginTop:15,
        color:'#ffffffff',
        fontWeight:'bold',

    }
})