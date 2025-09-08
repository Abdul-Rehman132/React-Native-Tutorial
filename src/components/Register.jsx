import { View, Text, TouchableOpacity,TextInput } from 'react-native'
import React, { useState } from 'react'
import { registerUser } from '../services/auth';
import LinearGradient from "react-native-linear-gradient";

const Register = ({navigation}) => {
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const [confirmPassword,setConfirmPassword]=useState('');
    const handleRegister= async()=>{
       if(!email||!password || !confirmPassword){
            alert("Please fill all fields");
            return;
        }
        if(password!==confirmPassword){
            alert("Passwords do not match");
            return;
        }
        try {
            await registerUser(email,password);
            alert("Registration Successful! Please verify your email before logging in.");
            setEmail('');
            setPassword('');
            setConfirmPassword('');

        } catch (error) {
            alert(error.message);
        }
    }
  return (
     <LinearGradient
          colors={["#ff7eb9", "#ffe6f0", "#ffffff"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className="flex-1 justify-center items-center"
        >
      <View className='w-11/12   bg-white rounded-lg p-5 shadow-lg elevation-lg '>
        <Text className='text-2xl font-bold text-center mb-5 text-pink-600'>Create Account</Text>
        <TextInput
        className='border border-gray-300 rounded-lg p-3 mb-4 w-full focus:border-pink-500'
        placeholder='Email'
        value={email}
        onChangeText={setEmail}
        keyboardType='email-address'
        autoCapitalize='none'
        />
        <TextInput
        className='border border-gray-300 rounded-lg p-3 mb-4 w-full focus:border-pink-500'
        placeholder='Password'
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
        />
         <TextInput
        className='border border-gray-300 rounded-lg p-3 mb-4 w-full focus:border-pink-500'
        placeholder='Confirm Password'
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry={true}
        />
        <TouchableOpacity className='bg-pink-600 p-4 rounded-lg mb-4' onPress={handleRegister}>
            <Text className='text-white text-center font-semibold text-lg'>Register</Text>
        </TouchableOpacity>
        <View className='flex-row justify-center'>
            <Text className='text-gray-600'>Already have an account? </Text>
            <TouchableOpacity onPress={()=>navigation.navigate('Authlogin')}>
                <Text className='text-pink-600 font-semibold'>Login</Text>
            </TouchableOpacity>
        </View>
      </View>
     </LinearGradient>
  )
}

export default Register