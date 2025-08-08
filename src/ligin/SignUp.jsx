import { SafeAreaView, StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
const SignUp = () => {
    return (
        <SafeAreaView>
            <View>
                <Text style={styles.view}>
                    Users enter their email
                    and password.
                    You verify credentials with your
                    backend or a service
                    like Firebase
                </Text>
            
            <View style={styles.textname}>
                <TextInput style={styles.input} placeholder='Enter Name ....' >
                </TextInput>
                <TextInput style={styles.inputem}
                    placeholder='Enter Name ....' >
                </TextInput>
                <TextInput style={styles.inputem}
                    placeholder='Enter Name ....' >
                </TextInput>
            </View>
                        </View>

        </SafeAreaView>
    )
}
export default SignUp
const styles = StyleSheet.create({
    input: {
        width: '90%',
        height: 50,
        borderRadius: 9,
        borderWidth: 1,
    },
    inputem: {
        width: '90%',
        height: 50,
        borderRadius: 9,
        borderWidth: 1,
        marginTop: 30
    },
    textname: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        marginVertical: '10%',
    },
    view: {
        fontSize: 30,
        fontWeight: 'bold',
        margin: 10,
        marginTop: 20,
        padding:20
    }
})