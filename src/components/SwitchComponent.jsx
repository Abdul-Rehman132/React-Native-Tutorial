// import React, {useState} from 'react';
// import {Switch, StyleSheet} from 'react-native';
// import { View } from 'react-native';
// import { Text } from 'react-native';


// const SwitchComponent = () => {
//   const [isDark, setIsDark] = useState(false);
//   const toggleSwitch = () => setIsDark(previousState => !previousState);
 
//    const backgroundColor = isDark ? '#121212' : '#ffffff';
//       const textColor = isDark ? '#ffffff' : '#000000';
//   return (
//    <View style={[styles.container,{ backgroundColor}]}>
//     <Text style={[{fontSize:22,marginTop:20},{color:textColor}]}>{isDark?'Dark Theme':'Light Theme'}</Text>
//         <Switch
        
//           trackColor={{false: '#767577', true: '#81b0ff'}}
//           thumbColor={isDark ? '#f5dd4b' : '#f4f3f4'}
//           onValueChange={toggleSwitch}
//           value={isDark}
//         />
//       </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//   },
// });

// export default SwitchComponent;



import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet, StatusBar } from 'react-native';

const SwitchComponent = () => {
  const [isDark, setIsDark] = useState(false);

  const toggleSwitch = () => setIsDark(prev => !prev);

  // Define dynamic styles based on theme
  const backgroundColor = isDark ? '#121212' : '#ffffff';
  const textColor = isDark ? '#ffffff' : '#000000';

  return (
    <View style={[styles.container, { backgroundColor }]}>
      {/* Optional: StatusBar color change */}
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={backgroundColor}
      />

      <Text style={[styles.text, { color: textColor }]}>
        {isDark ? 'Dark Mode' : 'Light Mode'}
      </Text>

      <Switch
        value={isDark}
        onValueChange={toggleSwitch}
        thumbColor={isDark ? '#f5dd4b' : '#f4f3f4'}
        trackColor={{ false: '#767577', true: '#81b0ff' }}
      />

       <Text style={[styles.text2, { color: textColor }]}>Mind Blowing</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  text: {
    fontSize: 10,
    textAlign: 'right',
    marginTop: 30,
    marginHorizontal: 5
  },
    text2: {
    fontSize: 30,
    textAlign: 'center',
    marginHorizontal: 5,
    fontWeight:'bold'
  },
});

export default SwitchComponent;