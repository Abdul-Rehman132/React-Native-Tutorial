import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native'
import React ,{useState}from 'react'

const Loader = () => {
    const [loading, setLoading] = useState(false);
  return (
    <View style={styles.container}>
        <Text style={styles.heading}>Thumak Thumak Jandi A Mayia Da Nal</Text>
       <TouchableOpacity style={styles.buttonStyle} onPress={()=>setLoading(!loading)}>
         <Text style={styles.buttonTextStyle}>{loading? 'HideLoader':'ShowLoader'}</Text>
       </TouchableOpacity>
       {
        loading &&(
           <View style={styles.loadercontainer}>
            <ActivityIndicator size="large" color="#4CAF50"/>
              <Text style={styles.loadingTextStyle}>Loading...</Text>
           </View>
        )
       }
    </View>
  )
}

export default Loader
const styles = StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:'#0a90caff'
    },
    buttonStyle:{
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:'#8ad24eff',
        padding:10,
        margin:10,
        borderRadius:10,
        width:140
    },
    buttonTextStyle:{
        color:'#fff',
        fontSize:20,
        fontWeight:'500',
    },
    loadercontainer:{
        width:120,
        height:120,
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:'#fff',
        borderRadius:10,
        shadowColor:'#000',
        shadowOffset:{width:0,height:2},
        shadowOpacity:0.25,
        shadowRadius:3.84,
        elevation:5,
    },
    loadingTextStyle:{
        marginTop:10,
        fontSize:16,
        fontWeight:'600',
        color:'#4CAF50',
    },
    heading:{
        fontSize:20,
        fontWeight:'600',
        color:'#fff',
        marginBottom:20,
        fontStyle:'italic',
    }
});