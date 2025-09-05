import { View, Text, FlatList, StyleSheet } from 'react-native'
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
]
const FlatListScreen = () => {

    const renderitem = ({item}) => (
        <View style={styles.items}>
            <Text style={styles.text}>{item.id}: {item.name}</Text>
        </View>
    );

  return (
    <View  style={styles.container}>
        <Text style={styles.hadding}>StudentList Example</Text>
      <FlatList
      data ={data}
       renderItem={renderitem}
       keyExtractor={(item) => item.id}
       contentContainerStyle={styles.list}
      />
    </View>
  )
}
const styles=StyleSheet.create({
  container: {
    backgroundColor:'#f0f0f0',
    paddingTop: 15,
  },
  list:{
    paddingHorizontal: 20,
  },
 items: {
    padding: 20,
    backgroundColor: 'cornflowerblue',
    borderWidth:2,
    borderColor: 'black',
    marginVertical: 8,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
 },
text:{
    fontSize: 28,
    color: 'white',
    fontWeight: '400',
},
hadding: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: 'black',
    textDecorationLine: 'underline',
    backgroundColor: 'green',
    padding: 10,
}

})
export default FlatListScreen