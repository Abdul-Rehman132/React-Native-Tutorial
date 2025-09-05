import { View, Text } from 'react-native'
import React from 'react'
import { Contectstyle } from '../Styling/Contectstyle'

const Contectitem = ({name,email}) => {
  return (
    <View style={Contectstyle.item}>
      <Text style={Contectstyle.name}>{name}</Text>
      <Text style={Contectstyle.email}>{email}</Text>
    </View>
  )
}

export default Contectitem