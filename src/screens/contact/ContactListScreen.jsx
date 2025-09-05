import {Text,FlatList } from 'react-native'
import React from 'react'
import { users } from './userContectinfo'
import Contectitem from '../../components/Contectitem'
import { Contectstyle } from '../../Styling/Contectstyle'

const ContactListScreen = () => {
    const renderusers = ({ item }) => <Contectitem name={item.name} email={item.email} />
  return (
  <FlatList
    data={users}
    renderItem={renderusers}
    keyExtractor={(item) => item.id}
    contentContainerStyle={Contectstyle.list}
    ListHeaderComponent={<Text style={Contectstyle.header}>Contacts</Text>}
  />
  )
}

export default ContactListScreen