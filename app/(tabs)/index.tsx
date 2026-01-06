import { Image, StyleSheet, Platform } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeMain from '../homescreens/homemain';
import DetailScreen from '../homescreens/detailscreen';

const Stack = createStackNavigator();


export default function HomeScreen() {
  
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeMain} />
      <Stack.Screen name="Detail" component={DetailScreen} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
