import { StyleSheet } from "react-native";

export const Contectstyle=StyleSheet.create({
    header: {
        fontSize: 30,
        fontWeight: 'bold',
        marginVertical: 15,
        color: 'crimson',
        textAlign: 'center',
        textTransform: 'uppercase',
        letterSpacing: 1,
        textShadowColor: '#000',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 1,
        backgroundColor: '#f0f0f0',
        textDecorationLine: 'underline',
    },
    list: {
        paddingHorizontal: 20,
        backgroundColor: '#f0f0f0',
    },
    item: {
        backgroundColor: 'crimson',
        padding: 15,
        marginVertical: 8,
        borderRadius: 10,
        shadowColor: '#000',    
    },
    name:{
        fontSize: 20,
        color: 'white',
        fontWeight: 'bold',
    },
    email: {
        fontSize: 16,
        color: 'white',
    },
});
