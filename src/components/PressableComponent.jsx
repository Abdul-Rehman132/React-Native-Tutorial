import { View, Text, Pressable,StyleSheet } from 'react-native'
import React from 'react'

const PressableComponent = () => {
    const onpresshandler = () => {
        console.log('You Pressed the Button!')
    }
  return (
    <View style={styles.container}>
        <Pressable style={styles.buttonStyle}
            onPress={onpresshandler}
            onPressIn={() => console.log('Pressed In!')}
            onPressOut={() => console.log('Pressed Out!')}
            onLongPress={() => console.log('Long Pressed!')}
            delayLongPress={2000} // 2 seconds
        >
            <Text style={styles.buttonTextStyle}>Press Me</Text>
        </Pressable>
    </View>
  )
}

export default PressableComponent
const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:'#d8ad21ff'
  },
    buttonStyle:{
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:'#007bff',
        padding:10,
        margin:10,
        borderRadius:10,
    },
    buttonTextStyle:{
        color:'#fff',
        fontSize:20,
        fontWeight:'500',
    },
});