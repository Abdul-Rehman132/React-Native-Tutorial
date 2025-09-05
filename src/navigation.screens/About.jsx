import { View, Text, TouchableOpacity, StyleSheet, TextInput } from 'react-native'
import React, { useState } from 'react'
import LinearGradient from 'react-native-linear-gradient';

const Home = ({navigation}) => {
  const [username,setusername]=useState('');
  const [password,setpassword]=useState('');
  const [mail,setmail]=useState('');

  const signuphandle=()=>{
    setusername('');
    setpassword('');
    setmail('');
  }

  return (
    <LinearGradient
      colors={['#081b86', '#4c669f', '#3b5998']}   
      style={styles.container}
    >
      <Text style={styles.header}>Signup</Text>

      <Text style={styles.user}>Enter Name</Text>
      <TextInput
        style={styles.name}
        value={username}
        placeholder='Enter User Name'
        placeholderTextColor="#888"
        onChangeText={setusername}
      />

      <Text style={styles.user}>Enter Email</Text>
      <TextInput
        style={styles.name}
        value={mail}
        placeholder='Enter Email'
        placeholderTextColor="#888"
        onChangeText={setmail}
        autoCapitalize='none'
        keyboardType='email-address'
      />

      <Text style={styles.user}>Password</Text>
      <TextInput
        style={styles.name}
        value={password}
        placeholder='Enter Password'
        placeholderTextColor="#888"
        onChangeText={setpassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={signuphandle}>
        <Text style={styles.buttontext}>Register</Text>
      </TouchableOpacity>

      {/* already have account */}
      <View style={styles.signupcontainer}>
        <Text style={{color:'#fff'}}>Already have an account?</Text>
        <TouchableOpacity onPress={()=>{navigation.navigate('Home')}}>
          <Text style={styles.sign}> Login</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  )
}

export default Home

const styles=StyleSheet.create({
  container:{
    flex:1,
    justifyContent:'center'
  },
  button:{
    borderRadius:10,
    alignItems:'center',
    backgroundColor:'#081b86',
    padding:10,
    marginHorizontal:20,
    elevation:8,
    marginVertical:5
  },
  buttontext:{
    fontSize:16,
    fontWeight:'600',
    color:'#fff',
  },
  header:{
    fontSize:28,
    fontWeight:'bold',
    color:'#fff',
    padding:20,
    textAlign:'center'
  },
  name:{
    borderColor:"#d3cbcb",
    borderWidth:1,
    marginHorizontal:15,
    marginBottom:10,
    paddingHorizontal:20,
    borderRadius:20,
    backgroundColor:'#fff',
    elevation:4
  },
  user:{
    marginHorizontal:25,
    marginBottom:5,
    color:'#fff',
    fontWeight:'500'
  },
  sign:{
    color:'#ffde59',
    fontWeight:'bold',
    marginHorizontal:5
  },
  signupcontainer:{
    flexDirection:"row",
    justifyContent:'center',
    marginVertical:10,
  }
})
