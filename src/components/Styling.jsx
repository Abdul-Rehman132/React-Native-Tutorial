import { View, Text,StyleSheet } from 'react-native'
import React from 'react'
import styles from '../Styling/Style'
const Styling = () => {
  return (
    <View>
        {/* // Inline styling */}
      <Text style={{fontSize:30,backgroundColor:"crimson",color:'white',marginVertical:20,textAlign:'center',borderWidth:5,padding:2}}>Inline Styling</Text>
       <Text style={style.text}>Internal Styling</Text>
        <Text style={styles.text}>External Styling</Text>
        <Text style={[styles.text,style.text,{backgroundColor:"crimson"}]}>Mix Styling</Text>
    </View>
  )
}
//internal styling
const style = StyleSheet.create({
    text: {
        fontSize: 30,
        backgroundColor: "purple",
        color: 'white',
        marginVertical: 15,
        textAlign: 'center',
        padding: 10,
        borderRadius: 20,
        fontWeight: 'bold',
        borderWidth: 5,
        borderColor: 'black',
        shadowColor: 'purple',
    }
})
export default Styling