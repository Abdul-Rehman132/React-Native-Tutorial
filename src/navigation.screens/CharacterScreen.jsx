import React, { useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity, Button } from 'react-native';
import { useGetPokemonListMutation, useGetPokemonDetailMutation, useGetPokemonDetailQuery } from '../services/apiMutation';

export default function CharacterScreen({navigation}) {
  const [getList, { data, isLoading, error }] = useGetPokemonListMutation();

     return (
        <View className='flex-1  justify-center bg-[#90cdf4] '>
                <TouchableOpacity className='bg-[#6200Ee] rounded-3xl my-10 mx-16 py-4 elevation-2xl' onPress={()=>getList(100)}>
                    <Text className='text-lg color-[#fff] text-center font-bold'>Press to show Character</Text>
                </TouchableOpacity>
                {isLoading && <ActivityIndicator />}
                {error && <Text>Error loading Pokémon</Text>}
                {data && (
                 <FlatList
                 className='mx-5  bg-[#fff] p-5 rounded-lg elevation-5'
                    data={data.results}
                    keyExtractor={(item) => item.name}
                    renderItem={({ item }) => (
                        <TouchableOpacity className='bg-gray-200 my-3 py-3 rounded-lg elevation-md' onPress={()=>handlePress(item.name)}>
                            <Text className='text-lg font-semibold color-[#d11515]' onPress={()=>navigation.navigate('detail',{ name: item.name })}>
                               Press for Detail:  {item.name} 
                             </Text>
                        </TouchableOpacity>
                )}
                />
                )} 

        </View>
    );
}