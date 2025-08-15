import React, { useState } from 'react'
import { Text, View, StyleSheet, Alert } from 'react-native'
import Input from '../components/Input/Input'
import Button from '../components/button/Button'

function MemberSign({navigation}) {
  const [userName, setUserName] = useState(null)
  const [userSurname, setUserSurname] = useState(null)
  const [userAge, setUserAge] = useState(null)
  const [userMail, setUserMail] = useState(null)
  const [userchronicDisease, setUserChronicDisease] = useState(null)

  function handleSubmit() {
    if (!userName || !userSurname || !userAge || !userMail || !userchronicDisease ){
      Alert.alert("Dombili fitness salonu" , "bilgiler boş bırakılamaz")
      return;
    }
      const user = {
        userName,
        userSurname,
        userAge,
        userMail,
        userchronicDisease,
      }
    navigation.navigate("MemberResultScreen", {user})
  }

  return (
    <View>
      {/* <Text style={styles.upper}>Member Sign</Text> */}
      <Input label={"üye adı"} placeholder="lütfen adınızı giriniz..." onChangeText={setUserName} />
      <Input label={"üye soyadı"} placeholder="lütfen soyadınızı giriniz..." onChangeText={setUserSurname} />
      <Input label={"üye yaşı"} placeholder="lütfen yaşınızı giriniz..." onChangeText={setUserAge} />
      <Input label={"üye mail adresi"} placeholder="lütfen mail adresinizi giriniz..." onChangeText={setUserMail} />
      <Input label={"kronik rahatsızlık"} placeholder="lütfen kronik rahatsızlığınızı giriniz (varsa)..." onChangeText={setUserChronicDisease} />
      <Button text="kaydı tamamla" onPress={handleSubmit} />

    </View>
  )
}
const styles = StyleSheet.create({
  upper: {
    marginTop: 50
  }
})

export default MemberSign