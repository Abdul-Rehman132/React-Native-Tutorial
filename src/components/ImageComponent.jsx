import { View, Text, ImageBackground, Image, StyleSheet } from 'react-native'
import React from 'react'

const ImageComponent = () => {
    const localImage=require('../Images/React.gif');
    const remoteImage={uri:'https://tse4.mm.bing.net/th/id/OIP.hVQkeU5o3hJ6GMke0XzLHwHaE7?pid=Api&P=0&h=220'};
    const bgImage={uri:'https://i.pinimg.com/originals/fc/8c/52/fc8c52d51f688507a9dafdb67ff173ab.jpg'};
  return (
    <ImageBackground
    source={bgImage}
    style={styles.background}
    resizeMode='repeat'
    >
        <View style={styles.content}>
            <Text style={styles.text}>React Native</Text>
            <Image
            source={localImage}
            style={ styles.image }
            resizeMode='cover'
            />
            <Image
            source={remoteImage}
            style={styles.image}
            resizeMode='cover'
            />
        </View>

    </ImageBackground>
  )
}

export default ImageComponent

const styles=StyleSheet.create({
    background:{
        flex:1,
        justifyContent:'center',
        alignItems:'center'
    },
    content:{
        padding:20,
        backgroundColor:'rgba(255,255,255,0.7)',
        borderRadius:10,
    },
    text:{
        fontSize:24,
        fontWeight:'bold',
        marginBottom:10,
        color:'#333',
        textAlign:'center'
    },
    image:{
        width:200,
        height:200,
        borderRadius:10,
        marginTop:10,
    }
})