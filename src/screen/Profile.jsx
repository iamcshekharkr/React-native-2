import { Alert, FlatList, Image, SafeAreaView, StyleSheet, Text, Touchable, TouchableOpacity, View } from 'react-native'
import React from 'react'
import ImagePath from '../containte/ImagePath'

const Profile = () => {
  const data = [
    { id: 1, iconnLeft: ImagePath.history, lable: "Oder History", next: ImagePath.next },
    { id: 1, iconnLeft: ImagePath.location, lable: "Shoping Adress", next: ImagePath.next },
    { id: 1, iconnLeft: ImagePath.request, lable: "Create Request", next: ImagePath.next },
    { id: 1, iconnLeft: ImagePath.privacy, lable: "Privacy Policy", next: ImagePath.next },
    { id: 1, iconnLeft: ImagePath.account_settings, lable: "Setting", next: ImagePath.next },
    { id: 1, iconnLeft: ImagePath.exit, lable: "Log Out", next: ImagePath.next },

  ]
  return (
    <SafeAreaView style={styles.maincontans}>
      <View style={styles.maincontan}>
        <TouchableOpacity onPress={() => Alert.alert('Working')}>
          <Image
            source={ImagePath.arriw_back}
            style={styles.imagepath} />
        </TouchableOpacity>
        <Text style={styles.profiletext}>{"Profile"}</Text>
        <View style={{ alignItems: 'center', marginTop: 20 }} >
          <View style={styles.profileview}>
            <View style={styles.profileviews}>
              <Image
                style={styles.imagepro}
                source={ImagePath.profile_image} />
              <TouchableOpacity
                onPress={() => Alert.alert('edit Image')}
                style={styles.editsopa}>
                <Image style={styles.edits}
                  source={ImagePath.edit} />
              </TouchableOpacity>
            </View>
          </View>
          <View>
            <Text style={styles.textname}>{'chandrashekhar kumar '}</Text>
            <Text style={styles.textnumber}>{'9807101892 '}</Text>
            <Text style={styles.textgmail}>{'iamcshekharkr@gmail.com'}</Text>
          </View>
          <FlatList
            data={data}
            keyExtractor={item=> item.id.toString}
            renderItem={({ item }) => {
              return (
                <View style={{marginTop:20,alignItems:'center', justifyContent:'center'}} >
                  <View style={{gap:20,flexDirection:'row',width:"100%",}}>
                    <Image style={{ width: 22, height: 20 }
                    } source={item.iconnLeft} />
                    <Text style={{fontWeight:'bold',fontSize:19}}>{item.lable}</Text>
                    <Image style={{ width: 20, height: 25 }} source={item.next} />
                  </View>
                </View>
              )
            }} />
        </View>
      </View>
    </SafeAreaView>

  )
}

export default Profile

const styles = StyleSheet.create({
  maincontan: {
    flex: 1,
    width: '100%',
    height: '100%'
  },
  maincontans: {
    flex: 1
  },
  imagepath: {
    width: 20,
    height: 20,
    marginTop: 40,
    paddingHorizontal: 30
  },
  profiletext: {
    fontSize: 30,
    textAlign: 'center',
    fontWeight: 'bold',
    fontStyle: 'italic',

  },
  profileview: {
    height: 140,
    width: 140,
    borderRadius: 100,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#336600',
    backgroundColor: '#336600'

  },
  profileviews: {
    height: 130,
    width: 130,
    borderRadius: 100,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#c5c2ceff',
    backgroundColor: '#76cbb7ff'

  },
  imagepro: {
    width: 120,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',

  },
  editsopa: {
    position: 'absolute',
    bottom: 1,
    right: 6

  },
  edits: {
    height: 40,
    width: 40
  },
  textname: {
    fontSize: 22,
    fontStyle: 'italic',
    fontWeight: 'bold',
    alignItems: 'center',
    marginTop: 16
  },
  textnumber: {
    fontStyle: 'italic',
    fontWeight: 'bold',
    alignItems: 'center',
    marginTop: 5,
    paddingHorizontal: 60,
    fontSize: 16
  },
  textgmail: {
    fontSize: 16,
    fontWeight: 'bold',
    paddingHorizontal: 10
  }


})