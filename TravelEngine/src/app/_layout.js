import { View } from 'react-native';
import { Stack } from 'expo-router';
import { Navbar } from '../components/Navbar';
import { AuthProvider } from '../context/auth';

export default function RootLayout() {
  return (
    <AuthProvider>
      <View style={{ flex: 1 }}>
        <Navbar />
        <Stack screenOptions={{ headerShown: false }} />
      </View>
    </AuthProvider>
  );
}
