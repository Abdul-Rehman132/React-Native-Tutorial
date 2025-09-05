import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { View, Text, TouchableOpacity, StyleSheet, TextInput } from 'react-native'

import Loginform from "../components/Loginform";
import Settings from "./Settings";

import First from "../components/First";

const Profile = () => (
<View style={{flex:1}}>
<Loginform/>
</View>
);
const HomeScreen = () => (
  <View style={styles1.container}>
  <First/>
  </View>
);
const Drawer = createDrawerNavigator();
const Drawers = () => {
  return (
   
      <Drawer.Navigator
        screenOptions={{
          headerStyle: styles1.header,
          headerTitleStyle: styles1.headerTitle,
          headerTintColor: "#fff",
        }}
      >
        <Drawer.Screen name="HomeScreen" component={HomeScreen}options={{headerShown:false}}/>
         <Drawer.Screen name="Profile" component={Profile}options={{headerShown:false}}/>
        <Drawer.Screen name="Settings" component={Settings}options={{headerShown:false}}/>
      </Drawer.Navigator>

  );
};

export default Drawers;

const styles1 = StyleSheet.create({
  container:
  {
    flex:1,
    justifyContent:'center',
    backgroundColor:'#e2f5f5ff'
  },
  header: {
    backgroundColor: "purple",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
  },
  settingheader:{
    fontSize:24,
    fontWeight:'bold',
    marginBottom:10
  }
});