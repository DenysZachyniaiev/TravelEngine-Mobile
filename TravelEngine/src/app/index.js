import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/auth';

export default function IndexScreen() {
  const { user, logout } = useAuth();
  const displayName = [user?.firstName, user?.lastName]
    .filter(Boolean)
    .join(' ');

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>TravelEngine</Text>
        <Text style={styles.subtitle}>
          Planuj podróże, odkrywaj nowe miejsca i zapisuj swoje trasy
        </Text>

        {user ? (
          <View style={styles.userBox}>
            <Text style={styles.userEmail}>
              Zalogowano: {user.displayName || user.email}
            </Text>
            <Text style={styles.userDetails}>
              {user.isPublic ? 'Profil publiczny' : 'Profil prywatny'}
            </Text>
            <Pressable
              style={styles.loginButton}
              onPress={() => router.push('/profile')}
            >
              <Text style={styles.loginButtonText}>Profil i prywatność</Text>
            </Pressable>
            <Pressable
              style={styles.loginButton}
              onPress={() => router.push('/stats')}
            >
              <Text style={styles.loginButtonText}>Statystyki podróżnicze</Text>
            </Pressable>
            <Pressable style={styles.logoutButton} onPress={logout}>
              <Text style={styles.logoutButtonText}>Wyloguj się</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.authActions}>
            <Pressable
              style={styles.loginButton}
              onPress={() => router.push('/login')}
            >
              <Text style={styles.loginButtonText}>Zaloguj się</Text>
            </Pressable>
            <Pressable
              style={styles.registerButton}
              onPress={() => router.push('/register')}
            >
              <Text style={styles.registerButtonText}>Załóż konto</Text>
            </Pressable>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 15,
    color: '#4b5563',
    textAlign: 'center',
    marginBottom: 8,
  },
  authActions: {
    flexDirection: 'row',
    gap: 10,
  },
  loginButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 10,
  },
  loginButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
  registerButton: {
    backgroundColor: '#eff6ff',
    borderWidth: 1,
    borderColor: '#bfdbfe',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  registerButtonText: {
    color: '#2563eb',
    fontSize: 15,
    fontWeight: '600',
  },
  userBox: {
    alignItems: 'center',
    gap: 6,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  userEmail: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
  },
  userDetails: {
    fontSize: 13,
    color: '#475569',
  },
  logoutButton: {
    marginTop: 8,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#e2e8f0',
  },
  logoutButtonText: {
    color: '#1e293b',
    fontSize: 14,
    fontWeight: '600',
  },
});
