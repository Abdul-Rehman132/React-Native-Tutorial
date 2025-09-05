import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React ,{useState}from 'react'
import My from './My';
const HideShowToggle = () => {
    const [show, setShow] = useState(true);
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>HideShowToggle</Text>
      {
        show?<My/>:null
      }
      <TouchableOpacity style={styles.button} onPress={()=>setShow(false)}>
        <Text style={styles.buttonText}>Hide</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={()=>setShow(true)}>
        <Text style={styles.buttonText}>Show</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={()=>setShow(!show)}>
        <Text style={styles.buttonText}>Toggle</Text>
      </TouchableOpacity>
    </View>
  )
}
const styles = StyleSheet.create({
    container:{
        flex:1,
        alignItems:'center',
        justifyContent:'center',
        backgroundColor:'#151E3D'
    },
    button:{
        backgroundColor:'blue',
        padding:10,
        marginTop:10,
        width:300,
        alignItems:'center',
        justifyContent:'center',
        borderRadius:5
    },
    buttonText:{
        color:'white',
        fontSize:20,
        fontWeight:'bold'
    },
    heading:{
        fontSize:30,
        fontWeight:'bold',
        marginBottom:10,
        color:'white'
    },
})
export default HideShowToggle