import React from 'react'
import { Text, View , StyleSheet} from 'react-native'

function MemberResult({route}) {
    const {user} = route.params;
    return (
        <View style={styles.top}>
            <Text style={styles.message}>Kayıt tamamlandı</Text>
            <Text style={styles.label}>Üye adı: {user.userName}</Text>
            <Text style={styles.label}>Üye soyadı: {user.userSurname}</Text>
            <Text style={styles.label}>Üye yaşı: {user.userAge}</Text>
            <Text style={styles.label}>Üye mail adresi: {user.userMail}</Text>
            <Text style={styles.label}>Üye kronik rahatsızlığı: {user.userchronicDisease} </Text>

        </View>
    )
}
const styles = StyleSheet.create({
    label:{
        fontWeight:"bold",
        fontSize:20,
        margin:5
       
    },
    top:{
        marginTop:50,
    },
    message:{
        fontWeight:"bold",
        fontSize:50,
        textAlign:"center"
    }

})


export default MemberResult