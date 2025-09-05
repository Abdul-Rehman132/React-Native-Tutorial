import { View, Text, SectionList, StyleSheet } from 'react-native'
import React from 'react'

const sectionListItems = [
  {
    title: 'FRUITS',
    data:[
       {id : 1,name: 'Apple'},
       {id : 2,name: 'Banana'},
       {id : 3,name: 'Mango'},
       {id : 4,name: 'Orange'},
       {id : 5,name: 'Grapes'},
       {id : 6,name: 'Pineapple'},
      {id : 7,name: 'Strawberry'},
    ],
  },
  {
    title: 'VEGETABLES',
    data:[
       {id : 8,name: 'Potato'},
       {id : 9,name: 'Tomato'},
       {id : 10,name: 'Carrot'},
       {id : 11,name: 'Cabbage'},
       {id : 12,name: 'Spinach'},
       {id : 13,name: 'Broccoli'},     
    ]
}];
const SectionListScreen = () => {
  const renderItemfun = ({ item }) => (
    <View>
      <Text style={styles.itemtext} >{item.id}:{item.name}</Text>
    </View>
  );
  const renderSectionHeaderfunc = ({section}) => (
    <View style={styles.header}>
      <Text style={styles.title}>{section.title}</Text>
    </View>
  );
  return (
    <View style={styles.container}>
     <SectionList
       sections={sectionListItems}
       renderItem={renderItemfun}
       renderSectionHeader={renderSectionHeaderfunc}
       keyExtractor={(item,index) => item.id+index}
     />
    </View>
  )
}
const styles=StyleSheet.create({
  container:{
    backgroundColor:'#f0f0f0',
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  header:{
    marginBottom: 5,
    padding: 10,
    backgroundColor: '#90ee90',
    borderRadius: 5,
  },
  itemtext:{
    fontSize: 18,
    padding: 10,
    backgroundColor: '#add8e6',
    marginVertical: 5,
    borderRadius: 5,
  },
});

export default SectionListScreen
