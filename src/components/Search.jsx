import { View, Text, TextInput, FlatList, StyleSheet } from 'react-native'
import React, { useState } from 'react'

const Search = () => {
    const [searchQuery,setsearchQuery]=useState('');
    const context=[
        {id:1,name:'AbdulRehman'},
        {id:2,name:'sehar'},
        {id:3,name:'dawood'},
        {id:4,name:'abdullah'},
        {id:5,name:'areeba'},
        {id:6,name:'zainab'},
        {id:7,name:'mantsha'},
        {id:8,name:'Ali'},
        {id:9,name:'Ahmad'},
        {id:10,name:'Bilal'},
        {id:11,name:'mani'},
        {id:12,name:'dawar'},
    ];
    const filtercontacts= context.filter(contact=>
        contact.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    const renderData=({item})=>(
    <View style={styles.contectitem}>
        <Text style={styles.contactname}>{item.name}</Text>
    </View>
    )
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact List</Text>
      <TextInput
      style={styles.search}
      placeholder='Search Contacts'
      placeholderTextColor="#888"
      value={searchQuery}
      onChangeText={setsearchQuery}
      />
      <FlatList
      data={filtercontacts}
      keyExtractor={(item)=>item.id}
      renderItem={renderData}
      contentContainerStyle={styles.listcontainer}
      />
    </View>
  )
}

export default Search
const styles=StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'#e3f2fd',
        padding:20
    },
    title:{
        fontSize:26,
        fontWeight:'bold',
        color:'#1e88e5',
        marginBottom:20,
        textAlign:"center"
    },
    search:{
        height:'40',
        borderColor:'#90caf9',
        borderWidth:1,
        borderRadius:20,
        paddingHorizontal:16,
        marginBottom:20,
        backgroundColor:'#fff'
    },
    listcontainer:{
        paddingBottom:20
    },
    contectitem:{
        padding:15,
        backgroundColor:'#fff',
        borderRadius:15,
        marginBottom:10,
        shadowColor:'#000',
        shadowOffset:{width:0,height:2},
        shadowOpacity:0.15,
       shadowRadius:5,
       elevation:3,
        flexDirection:'row',
       alignItems:'center'
    },
    contactname:{
        fontSize:18,
        color:'#424242'
    }
})