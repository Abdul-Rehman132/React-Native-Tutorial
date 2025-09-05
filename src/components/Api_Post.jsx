import { View, Text, TextInput, Button, Alert ,ScrollView,StyleSheet} from 'react-native'
import React, { useState ,useEffect} from 'react'
import axios from 'axios'

const Api_Post = () => {
    const [formdata,setformdata]=useState({Id:'',name:'',email:''})
     const [mydata, setmydata] = useState([])
    const handleinput=(feild,value)=>{
        setformdata({...formdata,[feild]:value})
    }
     useEffect(() => {
    axios.get('http://10.0.2.2:3000/student').then((result) => {
        setmydata(result.data);
      }).catch((err) => {
        console.log("API Error:", err);
      });
  }, []);
    const handlesubmit= async ()=>{
        try{
         const response= await axios.post('http://10.0.2.2:3000/student',formdata)
         Alert.alert('Success!','Data Submitted Successfully');
         setformdata({Id:'',name:'',email:''})
        }catch(error){
          Alert.alert('Error','Submitted Faild')
        }
    }
  return (
    <View style={styles.container}>
      <Text style={{fontSize:30,textAlign:'center',marginTop:10}}>Api_Post</Text>
    <TextInput
    style={styles.holder}
     placeholder='Enter Id'
     value={formdata.Id}
     onChangeText={(value)=>handleinput('Id',value)}
    />
    <TextInput
    style={styles.holder}
     placeholder='Enter Name'
      value={formdata.name}
     onChangeText={(value)=>handleinput('name',value)}
    />
    <TextInput
    style={styles.holder}
     placeholder='Enter Email'
      value={formdata.email}
     onChangeText={(value)=>handleinput('email',value)}
    />
    <Button title='Submit' onPress={handlesubmit}/>
    <ScrollView>
          {
          mydata.map((items) => (
            <View>
            <Text style={styles.nametext}>{items.name}</Text>
            <Text key={items.id}style={styles.mailtext}>{items.email}</Text>
            </View>
          ))
          }
          </ScrollView>
    </View>
  )
}

export default Api_Post
const styles=StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'#C5C6D0'},

   nametext:{
        fontSize: 20,
        backgroundColor: "#f0f0f0",
        color: '#333',
        marginVertical: 15,
        padding: 10,
        borderRadius: 20,
        fontWeight: 'bold',
        borderWidth: 5,
        borderColor: '#555',
        borderWidth:1,
        shadowColor: 'purple',
        elevation:5
    },
      mailtext:{
        fontSize: 20,
        backgroundColor: "#ADADC9",
        color: 'white',
        marginVertical: 15,
        padding: 10,
        borderRadius: 20,
        fontWeight: '400',
        borderWidth: 5,
        borderColor: 'black',
        borderWidth:1,
        shadowColor: 'purple',
        elevation:5
    },
    holder:{
        borderColor:'#333',
        borderWidth:1,
        marginBottom:10,
        borderRadius:15,
        backgroundColor:'#f0f0f0',
        elevation:5
    }
})