//<<<<<<<<<<<<<<<<<DRAWER NAVIGATOR>>>>>>>>>>>>>>>
// import React from "react";
// import { StyleSheet } from "react-native";
// import { NavigationContainer } from "@react-navigation/native";
// import { createDrawerNavigator } from "@react-navigation/drawer";

// import Profile from "./src/navigation.screens/Profile";
// import Settings from "./src/navigation.screens/Settings";
// import HomeScreen from "./src/navigation.screens/HomeScreen";

// const Drawer = createDrawerNavigator();

// const App = () => {
//   return (
//     <NavigationContainer>
//       <Drawer.Navigator
//         screenOptions={{
//           headerStyle: styles1.header,
//           headerTitleStyle: styles1.headerTitle,
//           headerTintColor: "#fff",
//         }}
//       >
//         <Drawer.Screen name="HomeScreen" component={HomeScreen} />
//         <Drawer.Screen name="Settings" component={Settings} />
//         <Drawer.Screen name="Profile" component={Profile} />
//       </Drawer.Navigator>
//     </NavigationContainer>
//   );
// };

// export default App;

// const styles1 = StyleSheet.create({
//   header: {
//     backgroundColor: "purple",
//   },
//   headerTitle: {
//     fontSize: 20,
//     fontWeight: "bold",
//     color: "white",
//   },
// });



//>>>>>>>>>> Stack Navigation///////>>>>>>>>>>>>>
// import { NavigationContainer } from "@react-navigation/native";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import React from "react";
// import { StyleSheet } from "react-native";
// import Home from "./src/navigation.screens/Home";
// import About from "./src/navigation.screens/About";

// const Stack=createNativeStackNavigator();
// const App=()=>{
//   return ( <NavigationContainer>
//       <Stack.Navigator
//       screenOptions={{
//         headerStyle:styles1.header,
//         headerTitleStyle:styles1.headerTitle,
//         headerTintColor:'#fff',
//         contentStyle:styles1.screen
//       }}
//      >
//        <Stack.Screen name="Home" component={Home} options={{headerShown:false}}/>
//       <Stack.Screen name="About" component={About} options={{headerShown:false}} />
//      </Stack.Navigator> 
    
//     </NavigationContainer>
//   );
// };

// export default App;
// const styles1=StyleSheet.create({
//   header:{
//     backgroundColor:"#081b86ff"
//   },
//   headerTitle:{
//     fontSize:26,
//     fontWeight:'600'
//   },
//   screen:{
//     backgroundColor:"#cddfecff"
//   }
// })


///>>>>>>>>>>>TAB_BOTTOM NAVIGATOR>>>>>>>>>>>
// import 'react-native-gesture-handler';
// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { View, Text, StyleSheet } from 'react-native';
// import Ionicons from 'react-native-vector-icons/Ionicons';
// const Tab_HomeScreen=() => (
//   <View style={styles.container}>
//     <Text style={styles.text}>Home Screen</Text>
//   </View>
// );
// const Tab_Setting=() => (
//   <View style={styles.container}>
//     <Text style={styles.text}>Setting</Text>
//   </View>
// );
// const Tab_Profile=() => (
//   <View style={styles.container}>
//     <Text style={styles.text}>Profile</Text>
//   </View>
// );
// const getTabBarIcon = (routeName, focused, color, size) => {
//   let iconName;
//   if (routeName === 'Home') {
//     iconName = focused ? 'home' : 'home-outline';}
//   else if (routeName === 'Settings') {
//     iconName = focused ? 'settings' : 'settings-outline';}
//   else if (routeName === 'Profile') {
//     iconName = focused ? 'person' : 'person-outline';}
//   return <Ionicons name={iconName} size={size} color={color} />;
//   }

// const Tab = createBottomTabNavigator();

// const App = () => {
//   return (
//     <NavigationContainer>
//       <Tab.Navigator
//       screenOptions={({ route }) => ({
//         tabBarIcon: ({ focused, color, size }) =>
//          getTabBarIcon(route.name, focused, color, size),
//         tabBarActiveTintColor: '#6200EE',
//         tabBarInactiveTintColor: 'gray',
//         tabBarStyle:{
//           paddingBottom:5,
//           height:60,
//         },
//       })}
//       >
//         <Tab.Screen name="Home" component={Tab_HomeScreen} options={{headerShown:false}} />
//         <Tab.Screen name="Settings" component={Tab_Setting} options={{headerShown:false}}/>
//         <Tab.Screen name="Profile" component={Tab_Profile} options={{headerShown:false}}/>
//       </Tab.Navigator>
//     </NavigationContainer>
//   );
// };

// export default App;
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#3e86a5ff',
//   },
//   text: {
//      fontSize: 30,
//      fontWeight: 'bold', 
//      color:"#040708ff"
//     },
// });



///>>>>>>>TAB_TOP NAVIGATOR>>>>>>>>>>>
// import 'react-native-gesture-handler';
// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { View, Text, StyleSheet } from 'react-native';
// import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
// const Tab_Chat=() => (
//   <View style={styles.container}>
//     <Text style={styles.text}>WhatsappChat</Text>
//   </View>
// );
// const Tab_Status=() => (
//   <View style={styles.container}>
//     <Text style={styles.text}>Status</Text>
//   </View>
// );
// const Tab_Calls=() => (
//   <View style={styles.container}>
//     <Text style={styles.text}>Calls</Text>
//   </View>
// );

// const Tab=createMaterialTopTabNavigator();


// const App = () => {
//   return (
//     <NavigationContainer>
//      <Tab.Navigator
//       screenOptions={{
//         tabBarActiveTintColor:'#6200EE',
//         tabBarInactiveTintColor:'gray',
//         tabBarStyle:{
//           backgroundColor:'#ffffffff'
//         },
//         tabBarIndicatorStyle:{
//           backgroundColor:'#6200EE',
//           height:3
//         },
//         tabBarLabelStyle:{
//           fontSize:16,
//         },
        
//       }}
//      >
//       <Tab.Screen name="Chats" component={Tab_Chat} />
//       <Tab.Screen name="Status" component={Tab_Status} />
//       <Tab.Screen name="Calls" component={Tab_Calls} />
//      </Tab.Navigator>
//     </NavigationContainer>
//   );
// };

// export default App;
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#08db4eff',
//   },
//   text: {
//      fontSize: 30,
//      fontWeight: 'bold', 
//      color:"#040708ff"
//     },
// });




