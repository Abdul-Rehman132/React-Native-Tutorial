import { View, Text, TouchableOpacity, StyleSheet, Modal} from 'react-native'
import React,{useState} from 'react'
const ModalDialogBox = () => {
    const [modalVisible,setModalVisible]=useState(false);
  return (
    <View style={styles.container}>
        <TouchableOpacity style={styles.openbutton}  activeOpacity={0.7} onPress={()=>setModalVisible(true)}>
            <Text style={styles.buttontext}>Show Modal</Text>
        </TouchableOpacity>
        <Modal 
        animationType='slide'
        visible={modalVisible}
        transparent={true}
        onRequestClose={()=>setModalVisible(false)}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalView}>
                    <Text style={styles.modalTitle}>Beautiful Modal</Text>
                    <Text style={styles.modalText}>This is Beautiful Modal</Text>
                    <TouchableOpacity style={styles.closebutton} onPress={()=>setModalVisible(false)}>
                        <Text style={styles.closebuttontext}>Close</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    </View>
  )
}

export default ModalDialogBox
const styles=StyleSheet.create({
    container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:'#b0a6a6ff'
    },
    openbutton:{
        justifyContent:'center',
        alignItems:'center',
        borderColor:'#fff',
        borderWidth:2,
        paddingVertical:10,
        paddingHorizontal:24,
        borderRadius:10,
        backgroundColor:'#6200ea',
        elevation:5
    },
    buttontext:{
        fontSize:15,
        color:'#fff',
        fontWeight:'bold',
        fontStyle:'italic'
    },
    modalOverlay:{
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:'rgba(0,0,0,0.7)',
    },
    modalView:{
        width:'80%',
        backgroundColor:'#fff',
        borderRadius:20,
        paddingVertical:22,
        paddingHorizontal:10,
        alignItems:'center',
        elevation:5
    },
    modalTitle:{
        fontSize:22,
        fontWeight:'bold',
        marginBottom:10,
        color:'#333',
        fontStyle:'italic'
    },
    modalText:
    {
        fontSize:16,
        marginBottom:20,
        alignItems:'center',
        color:'#555',
        fontStyle:'italic'
    },
   closebutton:{
     backgroundColor:'#03dace',
     paddingVertical:10,
     paddingHorizontal:20,
     borderRadius:20,
     borderColor:'#fff',
     borderWidth:2,
     elevation:5,
     borderCurve:'circular'
   },
   closebuttontext:{
    fontSize:16,
    color:'#fff',
    fontWeight:'bold'
   }
})

