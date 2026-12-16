import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthProvider, useAuth } from './src/auth';
import Login from './src/Login';
import List from './src/List';
import Detail from './src/Detail';
import Form from './src/Form';
import { colors } from './src/theme';

const Stack = createNativeStackNavigator();

function Screens() {
  const { ready, user } = useAuth();
  if (!ready) return null;
  return (
    <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: colors.green }, headerTintColor: '#fff' }}>
      {user ? (
        <>
          <Stack.Screen name="List" component={List} options={{ title: 'Petals & Stem' }} />
          <Stack.Screen name="Detail" component={Detail} options={{ title: 'Details' }} />
          <Stack.Screen name="Form" component={Form} options={{ title: 'Arrangement' }} />
        </>
      ) : (
        <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer><Screens /></NavigationContainer>
    </AuthProvider>
  );
}
