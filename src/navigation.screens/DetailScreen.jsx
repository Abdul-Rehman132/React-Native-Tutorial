
import { View, Text, Image, ActivityIndicator } from 'react-native';
import { useGetPokemonDetailMutation, useGetPokemonDetailQuery } from '../services/apiMutation';

export default function DetailScreen({ route }) {
  const { name } = route.params; 
  const  { data, isLoading, error } = useGetPokemonDetailQuery(name);

  return (
    <View className='flex-1  justify-center items-center bg-[#90cdf4] p-5'>
      {isLoading && <ActivityIndicator size="large" />}
      {error && <Text>Error loading detail</Text>}
      {data && (
        <View className='justify-center  bg-[#fff] py-10 px-20 rounded-2xl elevation-5'>
          <Text className='text-2xl font-bold mb-4 text-center auto text-[#1d027d] uppercase'>
            {data.name}
          </Text>
          <Image
            source={{ uri: data.sprites.front_default }}
            style={{ width: 120, height: 120 }}
          />
          <Text className='font-semibold text-1xl bg-[#4227a3] text-[#fff] p-3 rounded-lg'>Height</Text>
          <Text className='font-semibold text-1xl'>• {data.height}</Text>
          <Text className='font-semibold text-1xl bg-[#4227a3] text-[#fff] p-3 rounded-lg'>weight</Text>
          <Text className='font-semibold text-1xl'>• {data.weight}</Text>

          <Text className='font-semibold text-1xl bg-[#4227a3] text-[#fff] p-3 rounded-lg'>Abilities</Text>
          {data.abilities.map((a) => (
            <Text className='font-semibold text-1xl' key={a.ability.name}>• {a.ability.name}</Text>
          ))}

          <Text className='font-semibold text-1xl bg-[#4227a3] text-[#fff] p-3 rounded-lg'>Types</Text>
          {data.types.map((t) => (
            <Text className='font-semibold text-1xl' key={t.type.name}>• {t.type.name}</Text>
          ))}

          <Text className='font-semibold text-1xl bg-[#4227a3] text-[#fff] p-3 rounded-lg'>Stats</Text>
          {data.stats.map((s) => (
            <Text className='font-semibold text-1xl' key={s.stat.name}>
             • {s.stat.name}: {s.base_stat}
            </Text>
          ))}
        </View>
      )}
    </View>
  );
}