import { View, Text, TouchableOpacity, Image } from "react-native";
import React from "react";
import LinearGradient from "react-native-linear-gradient";

const AuthFirstScreen = ({navigation}) => {
  return (
    <LinearGradient
      colors={["#ff7eb9", "#ffe6f0", "#ffffff"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className="flex-1 justify-between"
    >
      <View className="p-8 mt-20">
        <Text className="text-5xl font-bold text-center text-[#b766a1] drop-shadow-lg">
          Travel With Me
        </Text>
        <Text className="text-lg text-center text-[#ca708e] mt-2 font-semibold">
          Your journey starts here ✈️
        </Text>
      </View>

      <View className="items-center mt-8">
        <Image
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/3125/3125713.png" }}
          className="w-40 h-40"
          resizeMode="contain"
        />
      </View>

      <View className="px-10 mb-20">
        <TouchableOpacity className="bg-[#ff4fa3] py-4 rounded-2xl shadow-md mb-4" onPress={()=>navigation.navigate("AuthLogin")}>
          <Text className="text-center text-lg font-bold text-white">
            Login
          </Text>
        </TouchableOpacity>

        <TouchableOpacity className="bg-white py-4 rounded-2xl shadow-md border border-pink-400" onPress={()=>navigation.navigate("Register")}>
          <Text className="text-center text-lg font-bold text-pink-600">
            Sign Up
          </Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

export default AuthFirstScreen;
