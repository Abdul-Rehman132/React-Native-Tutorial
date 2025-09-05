import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';
const Onpress = () => {
  const [name, setName] = useState('Ahmad');
 const [student, setstudent] = useState('Computer Science');
  const getName = () => {
    setName('Zainab Iman');
  };
 const getstudent = () => {
    setstudent('Software Engineering');
  };
  return (
    <View>
      <Text style={{ fontSize: 40 }}>Hello {name}</Text>
      <Text style={{ fontSize: 30 }}>Press the button to see the updated name</Text>
      <Button title="Press Here" onPress={getName} />
      <Text style={{fontSize:20}}>Iam a student of {student} </Text>
      <Button title="Press Here" onPress={getstudent} />
    </View>
  );
};
export default Onpress;
