import { View, Text ,Button} from 'react-native'
import React ,{useState,useEffect}from 'react'

const UseEffectUpdating = () => {
    const [count, setCount] = useState(1);
     const [score, setScore] = useState(10);
    useEffect(() => {
       console.log("useEffect called");
    },[count]);
      useEffect(() => {
       console.log("useEffect Updating called");
    },[score]);
  return (
    <View>
      <Text style={{fontSize:30,marginTop:15}}>UseEffectHookUpdating</Text>
       <Text style={{fontSize:30}}>Count:{count}</Text>
       <Button  title='counter' onPress={() => setCount(count + 1)}/>
        <Text style={{fontSize:30}}>Score:{score}</Text>
     <Button  title='counter' onPress={() => setScore(score + 10)}/>
    </View>
  )
}

export default UseEffectUpdating