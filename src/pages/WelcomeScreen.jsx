import React from 'react'
import { View, Text,StyleSheet } from 'react-native'
import Button from '../components/button/Button'

function WelcomeScreen({navigation}) {
    function goToMemberSign(){
navigation.navigate("MemberSignScreen")
    }
    return (
        <View style={styles.containers}>
            <Text style={styles.header}> Dombili Fitness Salonu</Text>
            <Button text="üye kaydı oluşturun" onPress={goToMemberSign}/>
        </View>
    )
}

const styles = StyleSheet.create({
    containers:{
        flex:1,
        justifyContent:"center",
        alignItems:"center"
    },
    header:{
        textAlign:"center",
        fontSize:30,
        fontWeight:"bold",
        margin:10,
    },
})

export default WelcomeScreen