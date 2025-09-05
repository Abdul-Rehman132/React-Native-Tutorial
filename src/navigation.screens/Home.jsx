import { View, Text, TouchableOpacity, StyleSheet, TextInput } from 'react-native'
import React, { useState, version } from 'react'
import LinearGradient from 'react-native-linear-gradient';

const Home = ({navigation}) => {
  const [username,setusername]=useState('');
  const [password,setpassword]=useState('');
  const usernames=()=>{
    setusername('');
    setpassword('');
  }
   const GoogleLogin = () => {
    // Handle Google login logic here
    console.log('Google Login');
  };
  const FacebookLogin = () => {
    // Handle Facebook login logic here
    console.log('Facebook Login');
  };
  const AppleLogin = () => {
    // Handle Apple login logic here
    console.log('Apple Login');
  }
  return (
     <LinearGradient
          colors={['#081b86', '#4c669f', '#3b5998']}   
          style={styles.container}
        >
      <Text style={styles.header}>Login</Text>
      <Text style={styles.user} >Email</Text>
      <TextInput
      style={styles.name}
      value={username}
       placeholderTextColor="#888"
      placeholder='Enter Email'
      onChangeText={setusername}
      />
        <Text style={styles.user}>Passoward</Text>
       <TextInput
       style={styles.name}
        placeholderTextColor="#888"
       value={password}
      placeholder='Enter password'
      onChangeText={setpassword}
      secureTextEntry
      />
      <TouchableOpacity style={styles.button}
      onPress={()=>{
        if(!username || !password){
          alert('Please fill all the details')
        }else{
          navigation.navigate('Drawer');
          usernames();
        }
      }}>
        <Text style={styles.buttontext}>Login</Text>
      </TouchableOpacity>
      <View style={styles.signupcontainer}>
      <Text style={styles.text}>You don't have an account ?</Text>
      <TouchableOpacity 
      onPress={()=>{navigation.navigate('About')}}>
        <Text style={styles.sign}>signup</Text>
      </TouchableOpacity>
      </View>
      <View style={styles.optionsContainer}>
              <Text style={styles.orText}>── OR ──</Text>
              <TouchableOpacity style={styles.googlebutton} onPress={GoogleLogin}>
                <Text style={styles.googleText}>🔴 Login With Google</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.facebookbutton} onPress={FacebookLogin}>
                <Text style={styles.facebookText}>🔵 Login With Facebook</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.applebutton} onPress={AppleLogin}>
                <Text style={styles.appleText}>🔵 Login With Apple</Text>
              </TouchableOpacity>
        </View>
     </LinearGradient>
  )
}

export default Home
const styles=StyleSheet.create({
  container:
  {
    flex:1,
    justifyContent:'center'
  },
   orText: {
    textAlign: 'center',
    marginVertical: 10,
    color: '#ffffffff',
  },
   googlebutton: {
    backgroundColor: '#ffffffff',
    padding: 8,
    borderRadius: 10,
    alignItems: 'center',
    borderColor: '#DD4B39',
    borderWidth: 1,
    marginHorizontal:20,
    elevation:5
  },
    googleText: {
    color: '#bc1b1bff',
    fontSize: 16,
    fontWeight: 'bold',
  },
    facebookbutton: {
    marginVertical: 10,
    backgroundColor: '#1f17b8ff',
    padding: 8,
    borderRadius: 10,
    alignItems: 'center',
    borderColor: '#3b5998',
    borderWidth: 1,
     marginHorizontal:20,
     elevation:5
  },
  facebookText: {
    color: '#ffffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  applebutton: {
    backgroundColor: '#c31515ff',
    padding: 8,
    borderRadius: 10,
    alignItems: 'center',
    borderColor: '#be0606ff',
    borderWidth: 1,
     marginHorizontal:20,
     elevation:5
  },
  appleText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  button:{
    borderColor:'#f309e3ff',
    borderRadius:10,
    alignItems:'center',
    backgroundColor:'#081b86ff',
    padding:8,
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
    fontSize:24,
    fontWeight:'bold',
    color:'#ffffffff',
    padding:20,
    textAlign:'center'
  },
  name:{
    borderColor:"#ffffffff",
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
    color:'#ffffffff'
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
  },
  optionsContainer:{
    justifyContent:'center',
  },
  text:{
    color:'#ffffffff'
  }
})