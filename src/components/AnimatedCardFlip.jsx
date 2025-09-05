import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
const AnimatedCardFlip = () => {
    const flip = useSharedValue(0);
    const frontImageStyle = require('../Images/React.gif');
    const backImageStyle = require('../Images/React.gif');
    const frontAnimatedStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { perspective: 1000 },
                { rotateY: `${flip.value}deg` }
            ],
            opacity: flip.value >= 90 ? 0 : 1,
        };
    });
    const backAnimatedStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { perspective: 1000 },
                { rotateY: `${flip.value + 180}deg` }
            ],
            opacity: flip.value >= 90 ? 1 : 0,
        };
    });
    const flipCard = () => {
       flip.value = withTiming(flip.value >= 90 ? 0 : 180, { duration: 500 });
    };
  return (
    <View className='flex-1 justify-center items-center bg-green-900 p-4'>
       <View className='w-64 h-96 relative'>
         <Animated.View
         style={[frontAnimatedStyle]}
            className='absolute w-full h-full rounded-lg overflow-hidden backface-hidden shadow-xl justify-center items-center'
         >
          <Image
          source={frontImageStyle}
            className='w-56 h-36 rounded-lg'
            resizeMode='cover'
          />
          <Text className='text-white text-2xl font-bold mt-4'>Front Side</Text>    
         </Animated.View>
            <Animated.View
            style={[backAnimatedStyle]}
            className='absolute w-full h-full rounded-lg overflow-hidden backface-hidden shadow-xl justify-center items-center'
            >
            <Image
            source={backImageStyle}
            className='w-56 h-36 rounded-lg'
            resizeMode='cover'
            />
            <Text className='text-white text-2xl font-bold mt-4'>Back Side</Text>
             
            </Animated.View>
       </View>
       <TouchableOpacity onPress={flipCard} className='mt-8 px-8 py-3 bg-[#6200EE] rounded-lg shadow-md'>
                <Text className='text-white text-lg font-semibold'>Flip Card</Text>
       </TouchableOpacity>
    </View>
  )
}

export default AnimatedCardFlip