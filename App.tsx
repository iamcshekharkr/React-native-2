import { StyleSheet, Text, View } from 'react-native'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from './src/screen/Home';
import about from './src/screen/about';
import Profile from './src/screen/Profile';
import Search from './src/screen/Search';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Fontisto from 'react-native-vector-icons/Fontisto';
import SignUp from './src/ligin/SignUp';






const Stack = createNativeStackNavigator()
function HomeScreen() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="About" component={about} />
    </Stack.Navigator>
  );
}
const Tab = createBottomTabNavigator();
function TabNavigator() {
  return (
    <Tab.Navigator initialRouteName='Home'
      screenOptions={{
        tabBarActiveTintColor: 'purple',
        tabBarInactiveTintColor: 'black',
        tabBarLabelStyle: {
          fontSize: 16
        },
        tabBarStyle: {
          height: "9%"
        }
      }}>
      <Tab.Screen name="Home"
        component={Home} options={{
          tabBarIcon: ({ size, color }) => (
            <Ionicons name="home" color={color} size={24} />
          ),
          headerShown: false
        }} />
      <Tab.Screen name="About"
        component={about} options={{
          tabBarIcon: ({ size, color }) => (
            <Fontisto name="bug" color={color} size={24} />
          ),
          headerShown: false
        }} />
      <Tab.Screen name="Profile"
        component={Profile} options={{
          tabBarIcon: ({ size, color }) => (
            <Fontisto name="user-secret" color={color} size={24} />
          ),
          headerShown: false
        }} />
    </Tab.Navigator>
  );
}
const App = () => {
  return (
    <NavigationContainer>
      <TabNavigator></TabNavigator>
    </NavigationContainer>
  )
}
export default App
const styles = StyleSheet.create({})