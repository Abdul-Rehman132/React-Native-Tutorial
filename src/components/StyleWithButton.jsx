import { View, Text ,Button, TouchableOpacity, StyleSheet, TouchableHighlight, TextInput} from 'react-native'
import React,{useState} from 'react'

const StyleWithButton = () => {
    const [username,setUsername] = useState('');
    const [password,setPassword] = useState('');
    const loginhandler = () =>{
        console.log('Username:',username);
        console.log('Password:',password);
        setUsername('');
        setPassword('');
    }
  return (
    <View style={styles.container}>
      <Text style={{fontSize:30,marginTop:10}}>SnapChat</Text>
      <TextInput
      style={styles.input}
        placeholder='Enter Username'
      />
      <TextInput
        style={styles.input}
        placeholder='Enter Password'
      />
        <TouchableOpacity style={styles.btn} activeOpacity={0.7}onPress={()=>loginhandler()}>
          <Text style={styles.btnText}>Login</Text>
        </TouchableOpacity>
        {/* <TouchableHighlight style={styles.btn} underlayColor='black' onPress={()=>console.log('You Pressed Me!')}>
            <Text style={styles.btnText}>TouchAbleHighlight</Text>
        </TouchableHighlight> */}
    </View>
  )
}
const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:'yellow'
    },
    btn:{
        backgroundColor:'purple',
        padding:15,
        marginTop:10,
        alignItems:'center',
        borderRadius:10,
        marginHorizontal:10,
    },
    btnText:{
        color:'white',
        fontSize:20,
        fontWeight:'bold'
    },
    input:{
        borderWidth:1,
        borderColor:'black',
        width:'80%',
        marginTop:10,
        padding:10,
        borderRadius:10,
        backgroundColor:'white'
    }
})
export default StyleWithButton