import { View, Text, Button } from 'react-native';
import React from 'react';
//jsx is a syntax extension for JavaScript that looks similar to XML or HTML.
//It allows you to write HTML-like code within JavaScript, which is then transformed into JavaScript objects by tools like Babel.
//JSX is commonly used in React and React Native to describe the UI structure and components in a more readable and declarative way.
const JSX = () => {
    let name= 'Zainab Iman';
    const getAge = () => {
        return 20;
    }
  return (
    <View>
      <Text style={{fontSize:40}}>React Native Mobile App Developer </Text>
      <Text style={{fontSize:30}}>{name}</Text>
      <Text style={{fontSize:30}}> And I Am {getAge()} Year Old</Text>
      <Button title="Press Here"/>
    </View>
  )
};
export default JSX;