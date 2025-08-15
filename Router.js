import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomeScreen from './src/pages/WelcomeScreen';
import MemberSign from './src/pages/MemberSign';
import MemberResult from './src/pages/MemberResult';

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
      screenOptions={{
        headerShown:false
      }}
      initialRouteName="Welcome">
        <Stack.Screen
          name="Welcome"
          component={WelcomeScreen}
          // options={
          //   {headerShown: false,}
          // }
          
        />
        <Stack.Screen 
        name="MemberSignScreen"
        component={MemberSign}
        />
   <Stack.Screen 
        name="MemberResultScreen"
        component={MemberResult}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;

