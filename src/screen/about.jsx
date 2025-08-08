import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
const about = () => {
  return (
    <View>
      <TouchableOpacity 
      onPress={()=>Alert.alert("Not work king  time Ofter")}
      style={styles.touch}>
              <Text>about</Text>

      </TouchableOpacity>
    </View>
  )
}
export default about

const styles = StyleSheet.create({
  touch:{
    alignItems:'center',
    justifyContent:'center',
    marginTop:'90%',
    borderRadius:50,
    borderWidth:2,
    height:40
  }
})