import { View, Text, Button, Alert, StyleSheet } from 'react-native'
import React from 'react'

const AlertExample = () => {
    const ShowAlert=()=>{
        Alert.alert(
            'Alert Title',
            'Your storage full',
            [
                {
                    text:'Cancel',
                    onPress:()=>console.log('Cancel'),
                    style:'cancel'
                },
                {
                     text:'OK',
                    onPress:()=>console.log('OK'),
                },
            ],
            {cancelable:false}
        )
    }
  return (
    <View style={styles.container}>
      <Text style={{fontSize:30,margin:10,color:'#fff',fontWeight:'bold'}}>AlertExample</Text>
      <Button title='Show Alert' onPress={ShowAlert}/>
    </View>
  )
}

export default AlertExample
const styles=StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:'black'
    }
})