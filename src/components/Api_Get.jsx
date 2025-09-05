import { View, Text, StyleSheet, ScrollView } from 'react-native';
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Api_Get = () => {
  const [mydata, setmydata] = useState([]);

  useEffect(() => {
    axios.get('http://10.0.2.2:3000/student').then((result) => {
        setmydata(result.data);
      }).catch((err) => {
        console.log("API Error:", err);
      });
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>GET API METHOD</Text>
      <ScrollView>
      {
      mydata.map((items) => (
        <View>
        <Text style={styles.nametext}>{items.Id}: {items.name}</Text>
        <Text key={items.id}style={styles.mailtext}>{items.email}</Text>
        </View>
      ))
      }
      </ScrollView>
    </View>
  );
};

export default Api_Get;
const styles=StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'#C5C6D0'
    },
    heading:{
        textAlign:'center',
        justifyContent:'center',
        padding:12,
        marginTop:15,
        fontSize:30,
        fontWeight:'bold',
        color:"#041d39ff"
    },
   nametext:{
        fontSize: 20,
        backgroundColor: "#f0f0f0",
        color: '#333',
        marginVertical: 15,
        padding: 10,
        borderRadius: 20,
        fontWeight: 'bold',
        borderWidth: 5,
        borderColor: '#555',
        borderWidth:1,
        shadowColor: 'purple',
        elevation:5
    },
      mailtext:{
        fontSize: 20,
        backgroundColor: "#ADADC9",
        color: 'white',
        marginVertical: 15,
        padding: 10,
        borderRadius: 20,
        fontWeight: '400',
        borderWidth: 5,
        borderColor: 'black',
        borderWidth:1,
        shadowColor: 'purple',
        elevation:5
    },
})
