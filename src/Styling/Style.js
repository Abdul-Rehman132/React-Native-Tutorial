import { StyleSheet } from "react-native"
//External styling
//This file is used to create external styles that can be imported into components
const styles = StyleSheet.create({
    text: {
        fontSize: 30,
        backgroundColor: "#051094",
        color: 'white',
        marginVertical: 15,
        textAlign: 'center',
        padding: 10,
        borderRadius: 2,
        fontWeight: 'semibold',
        borderWidth: 2,
        borderColor: 'blue',
        shadowColor: 'white',
        borderStyle: 'dashed',
        shadowOffset: { width: 0,height: 2 },
        shadowOpacity: 1,
        shadowRadius: 2,
        elevation: 5,
        width: 300,
        alignSelf: 'center',
        marginTop: 10,
        // fontFamily:'Cochin'
    }
})
export default styles;