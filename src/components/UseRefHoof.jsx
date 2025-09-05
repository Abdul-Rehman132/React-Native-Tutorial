import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native'
import React, { useRef } from 'react'

const UseRefHoof = () => {
    const inputRef= useRef();
    const inputhandeler = () => {
        inputRef.current.setNativeProps({
            text:'Abdul Rehman',
            style:{color:'white',backgroundColor:'crimson'},
        });
          inputRef.current?.focus();
    }
  
  return (
    <View style={styles.container}>
        <Text style={styles.heading}>Login</Text>
      <TextInput
        ref={inputRef}
      style={styles.input}
        placeholder="Enter Your Text"
        placeholderTextColor="lightgrey"
      />
       <TextInput
        ref={inputRef}
      style={styles.input}
        placeholder="Enter Your password"
        placeholderTextColor="lightgrey"
        secureTextEntry={true}
        
      />
      <TouchableOpacity style={styles.button} onPress={inputhandeler}>
        <Text style={styles.buttontext}>Submit</Text>
      </TouchableOpacity>
    </View>
  )
}

export default UseRefHoof
const styles=StyleSheet.create({
    input:{
        borderWidth:1,
        borderColor:'#f0f0f0',
        marginHorizontal:20,
        marginTop:20,
        padding:10,
        fontSize:20,
        borderRadius:10,
        backgroundColor:'white',
    },
    button:{
        backgroundColor:'blue',
        padding:10,
        margin:20,
        borderRadius:10,
        alignItems:'center',
    },
    buttontext:{
        color:'white',
        fontSize:20,
        fontWeight:'bold',
    },
    container:{
        flex:1,
        justifyContent:'center',
        backgroundColor:'#282828', 
    },
    heading:{
        fontSize:30,
        fontWeight:'bold',
        textAlign:'center',
        color:'white',
        fontStyle:'italic',
    }
})