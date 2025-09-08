import { View, Text, TouchableOpacity,TextInput} from 'react-native'
import React, { useState } from 'react'
import { loginUser } from '../services/auth';
import LinearGradient from "react-native-linear-gradient";
const AuthLogin = ({navigation}) => {
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');

    const handleLogin= async()=>{
        if(!email||!password){
            alert("Please fill all fields");
            return;
        }
        try {
            await loginUser(email,password);
            alert("Login Successful!");
            setEmail('');
            setPassword('');
        }
          catch (error) {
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
        <Text className='text-2xl font-bold text-center mb-5 text-pink-600'>Login</Text>
        <TextInput
        className='border border-gray-300 rounded-lg p-3 mb-4 w-full focus:border-pink-500'
        placeholder='Email'
        value={email}
        onChangeText={setEmail}
        keyboardType='email-address'
        autoCapitalize='none'
        />
        <TextInput
        className='border border-gray-300 rounded-lg p-3 mb-3 w-full focus:border-pink-500'
        placeholder='Password'
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
        />
          <TouchableOpacity onPress={()=>navigation.navigate('Resetpassword')}>
                <Text className='text-pink-600 font-semibold mb-4 text-right'>forget password?</Text>
            </TouchableOpacity>
        <TouchableOpacity className='bg-pink-600 p-4 rounded-lg mb-4' onPress={handleLogin}>
            <Text className='text-white text-center font-semibold text-lg'>Login</Text>
        </TouchableOpacity>
        <View className='flex-row justify-center'>
            <Text className='text-gray-600'>Already have an account? </Text>
            <TouchableOpacity onPress={()=>navigation.navigate('Register')}>
                <Text className='text-pink-600 font-semibold'>signup</Text>
            </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  )
}

export default AuthLogin