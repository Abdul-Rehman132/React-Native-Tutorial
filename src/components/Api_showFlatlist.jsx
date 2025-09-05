import { View, Text, FlatList, StyleSheet } from 'react-native'
import React, { useEffect, useState } from 'react'
import axios from 'axios';

const Api_showFlatlist = () => {
    const [list,setlist]=useState([]);
    useEffect(()=>{
        axios.get('http://10.0.2.2:3000/student').then((response)=>{
           setlist(response.data)
        })
    },[]);
    const renderData=({item})=>(
     <View style={styles.card}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.email}>{item.email}</Text>
     </View>
    )
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>USERS</Text>
      <FlatList
      data={list}
      renderItem={renderData}
      keyExtractor={(item)=>item.id.toString()}
      />
    </View>
  )
}

export default Api_showFlatlist
const styles=StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'#e0f7fa',
        padding:20
    },
    heading:{
       fontSize:30,
       textAlign:'center',
       marginBottom:20,
       fontWeight:'bold',
       color:"#00796b"
    },
    card:{
        backgroundColor:'#fff',
        padding:20,
        marginBottom:15,
        borderRadius:10,
        shadowColor:'#000',
        shadowOffset:{width:0,height:4},
        shadowOpacity:0.2,
        shadowRadius:10,
        elevation:8,
        borderLeftWidth:5,
        borderLeftColor:'#00796b'
    },
    name:{
        fontSize:20,
        fontWeight:'600',
        color:'#004d40',
        marginBottom:5,
    },
    email:{
        fontSize:16,
        color:'#00796b'
    }
})