import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import React,{ useState } from 'react'

const Mylogin = () => {
    const [name,setName]=useState('');
  return (
    <View className='flex-1 justify-center items-center bg-gray-900 p-4'>
      <Text className='text-4xl font-bold text-yellow-300 mb-10'>Mylogin</Text>
      <TextInput
      placeholder='Enter Your Name'
      placeholderTextColor={'#ccc'}
      className='w-full h-12 bg bg-gray-400 rounded-lg px-4 mb-4 text-white'
      value={name}
      onChangeText={text=>setName(text)}
      />
      <Text className='text-2xl text-white'>Hello, {name}</Text>
      <TouchableOpacity>
        <View className='w-full h-12 bg-blue-600 rounded-lg justify-center items-center mt-4'>
            <Text className='text-white text-lg font-semibold'>Submit</Text>
        </View>
      </TouchableOpacity>
    </View>
  )
}

export default Mylogin