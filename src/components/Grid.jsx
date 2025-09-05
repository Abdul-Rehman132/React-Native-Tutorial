import { View, Text, ScrollView, StyleSheet } from 'react-native'
import React from 'react'
const data=[
  {name: 'Abdul Rehman', id: '1'},
  {name: 'John Doe', id: '2'},
  {name: 'Jane Smith', id: '3'},
  {name: 'Alice Johnson', id: '4'},
  {name: 'Bob Brown', id: '5'},
  {name: 'Charlie White', id: '6'},
  {name: 'Diana Prince', id: '7'},
  {name: 'Ethan Hunt', id: '8'},
  {name: 'Fiona Gallagher', id: '9'},
  {name: 'George Costanza', id: '10'},
  {name: 'Hannah Montana', id: '11'},
  {name: 'Ian Malcolm', id: '12'},
  {name: 'Jack Sparrow', id: '13'},
  {name: 'Katherine Pierce', id: '14'},
  {name: 'Liam Neeson', id: '15'},
  {name: 'Mia Wallace', id: '16'},
]
const Grid = () => {
  return (
    <View style={styles.Maincontainer}>
      <Text style={styles.header}>Grid</Text>
      <ScrollView contentContainerStyle={styles.container}>
        {
            data.map((item)=>(
            <View key={item.id} style={styles.griditem}>
                <Text style={styles.itemText}>{item.name}</Text>
            </View>
            ))
        }
      </ScrollView>
    </View>
  )
}
const styles=StyleSheet.create({
  Maincontainer: {
    flex: 1,
    padding: 10,
   
  },
  header:{
    fontSize: 24,
    fontWeight: 'bold',
    margin: 15,
    textAlign: 'center',
    color: '#222',
    borderWidth:1,
    borderColor: '#ccc6c5ff',
    borderRadius: 10,
    backgroundColor: '#f0f8ff',

  },
  container:{
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 10,
  },
  griditem:{
    backgroundColor:'#ff6f61',
    width: '48%',
    alignItems: 'center',
    justifyContent: 'center',
    height: 100,
    padding: 20,
    marginBottom: 10,
    borderRadius: 15,
  },
  itemText:{
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
})
export default Grid