// import { View, Text } from 'react-native'
// import React from 'react' 
// import { Provider } from 'react-redux'
// import { NavigationContainer } from '@react-navigation/native'
// import {createNativeStackNavigator} from '@react-navigation/native-stack'
// import CharacterScreen from './src/navigation.screens/CharacterScreen'
// import DetailScreen from './src/navigation.screens/DetailScreen'
// import store from './src/app/mutationstore'
// import "./global.css"

// const Stack = createNativeStackNavigator()
// const App = () => {
//   return (
//     <Provider store={store}>
//     <NavigationContainer>
//        <Stack.Navigator>
//           <Stack.Screen name='characters' component={CharacterScreen} options={{headerShown: false}}/>
//           <Stack.Screen name='detail' component={DetailScreen} options={{headerShown: false}}/>
//        </Stack.Navigator>
//     </NavigationContainer>
//     </Provider>
//   )
// }

// export default App


// import React from "react";
// import { NavigationContainer } from "@react-navigation/native";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import "./global.css"

// import Register from "./src/components/Register"; 
// import AuthLogin from "./src/components/AuthLogin";
// import AuthFirstScreen from "./src/components/AuthFirstScreen";
// import Resetpassword from "./src/components/Resetpassword";

// const Stack = createNativeStackNavigator();

// export default function App() {
//   return (
//       <NavigationContainer
//       className="flex-1"
//       >
//         <Stack.Navigator>
//           <Stack.Screen name="AuthFirstScreen" component={AuthFirstScreen} options={{headerShown:false}} />
//           <Stack.Screen name="Authlogin" component={AuthLogin} options={{headerShown:false}} />
//            <Stack.Screen name="Resetpassword" component={Resetpassword} options={{headerShown:false}} />
//           <Stack.Screen name="Register" component={Register} options={{headerShown:false}} />
           
//         </Stack.Navigator>
//       </NavigationContainer>
//   );
// }

import { View, Text } from 'react-native'
import React from 'react'
import UseRefVideo from './src/components/UseRefVideo'

const App = () => {
  return (
    <View style={{flex:1}}>
      <UseRefVideo/>
    </View>
  )
}

export default App



















































// import { NavigationContainer } from "@react-navigation/native";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import React from "react";
// import { StyleSheet } from "react-native";
// import Home from "./src/navigation.screens/Home";
// import About from "./src/navigation.screens/About";
// import Drawers from "./src/navigation.screens/Drawers";
// import LinearGradient from 'react-native-linear-gradient';
// const Stack=createNativeStackNavigator();
// const App=()=>{
//   return (
//      <NavigationContainer>
//       <LinearGradient
//                 colors={['#081b86', '#4c669f', '#3b5998']}   
//                 style={{flex:1}}
//               >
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
//      <Stack.Screen name="Drawer" component={Drawers} options={{headerShown:false}} />
//      </Stack.Navigator> 
//     </LinearGradient>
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



// import { View, Text } from 'react-native'
// import Parent from './src/components/Parent';
// import ImageComponent from './src/components/ImageComponent';
// import Async_storage from './src/components/Async_storage'

// import { Provider } from 'react-redux';
// import { store } from './src/redux/store/store';
// import CounterRedux from './src/components/CounterRedux';
{/* <ZustandExample /> */}
// import ZustandExample from './src/components/ZustandExample';
// import AnimatedCardFlip from "./src/components/AnimatedCardFlip";
// import Mylogin from "./src/components/Mylogin";
// import HomeScreen from "./src/navigation.screens/HomeScreen";

// import React from "react";
// import { View, Text } from "react-native";
// import "./global.css"
// import { Provider } from "react-redux";
// import { store } from "./src/app/pookestore";
// import FetchPookemon from "./src/components/Fetchpookemon";
// const App = () => {
//   return (
//     <Provider store={store}>
//       <View className="flex-1 justify-center items-center bg-blue-200">
//       <Text className="text-3xl font-bold text-white mb-4">Pookemon Info</Text>
//       </View>
//       <FetchPookemon />
//     </Provider>
    // <View className="flex-1" >
    //   {/* <Text className="text-white text-3xl font-bold">
    //     Hello NativeWinder
    //   </Text> */}
    //   {/* <Mylogin/> */}
    //   {/* <AnimatedCardFlip/> */}
    //    {/* <HomeScreen/> */}
    // </View>
//   );
// };

// export default App;




//>>>>Redux Example>>>>>>>
 //  <Provider store={store}>
  //   <CounterRedux/>
  //  </Provider>


//>>>>Async Storage Example>>>>>>>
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

