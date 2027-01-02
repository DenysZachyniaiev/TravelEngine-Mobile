import { router, usePathname } from 'expo-router';
import {
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/auth';

export function Navbar() {
  const { user } = useAuth();
  const pathname = usePathname();
  const { width } = useWindowDimensions();
  const isSmallScreen = width < 480;

  function handleProfilePress() {
    if (pathname === '/profile') {
      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace('/');
      }
      return;
    }
    router.push('/profile');
  }

  return (
    <SafeAreaView edges={['top']} style={styles.safeArea}>
      <View style={styles.container}>
        <Pressable onPress={() => router.push('/')} hitSlop={8}>
          <Text style={styles.logo}>TravelEngine</Text>
        </Pressable>

        {user ? (
          <Pressable
            style={({ pressed }) => [
              isSmallScreen ? styles.profileIconButton : styles.profileButton,
              pressed && styles.pressed,
            ]}
            onPress={handleProfilePress}
            accessibilityLabel="Profil użytkownika"
            hitSlop={8}
          >
            <Text style={styles.profileIcon}>👤</Text>
            {!isSmallScreen ? (
              <Text style={styles.profileText} numberOfLines={1}>
                {user.displayName || 'Profil'}
              </Text>
            ) : null}
          </Pressable>
        ) : (
          <Pressable
            style={({ pressed }) => [
              styles.loginButton,
              pressed && styles.pressed,
            ]}
            onPress={() => router.push('/login')}
            hitSlop={8}
          >
            <Text style={styles.loginText}>Zaloguj się</Text>
          </Pressable>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    position: 'relative',
    zIndex: 100,
    elevation: 4,
  },
  container: {
    height: 52,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
    letterSpacing: -0.3,
  },
  profileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    maxWidth: 180,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#f1f5f9',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  profileIconButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f1f5f9',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  profileIcon: {
    fontSize: 15,
  },
  profileText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#0f172a',
  },
  loginButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#2563eb',
  },
  loginText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#ffffff',
  },
  pressed: {
    opacity: 0.8,
  },
});
