import { View, Text ,Button,StyleSheet} from 'react-native'
import React,{useContext} from 'react'
import { CounterContext } from './Parent'


const SubChild = () => {
    const {count,increment}=useContext(CounterContext);
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Count: {count}</Text>
      <Button title='Counter' onPress={increment}/>
    </View>
  )
}

export default SubChild
const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center'
    },
    text:{
        fontSize:20,
        fontWeight:'bold',
        marginBottom:20
    }

})