import { StyleSheet,View, Text, TextInput , Button } from 'react-native'
import React, { useState } from 'react'

const settings = () => {
    const [userName,setUserName] = useState("");
    const [repo,setRepo] = useState("");
    const fetchRepos = () => {
        console.log(userName)
        fetch(`https://api.github.com/users/${userName}/repos`)
        .then(response => response.json())
        .then(data => setRepo(data[0].name))
        .catch( err => console.log("got errror",err))
    }
  return (
    <View style={styles.container}>
      <Text>settings</Text>
      <TextInput 
      style={styles.input}
      value={userName}
      onChangeText={setUserName}
      placeholder='enter your userName' />
      <Text>user name is : {userName}</Text>
      <Button title="Fetch Repos" onPress = {fetchRepos} />
      <Text>{repo}</Text>
    </View>
  )
}

export default settings

const styles = StyleSheet.create({
    container: {
        flex:1,
        justifyContent:"center",
        alignItems:"center"
    },
    input:{
        width:"80%",
        height:40,
        borderColor:"gray",
        borderWidth:1,
        borderRadius:7,
        marginTop:10,
        marginBottom:15,
        backgroundColor:"white"
    }
})