import { useState } from 'react';
import { router } from 'expo-router';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/auth';

export default function ProfileSettingsScreen() {
  const { user, updateProfile, deleteAccount } = useAuth();

  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [isPublic, setIsPublic] = useState(Boolean(user?.isPublic));
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const [savedMessage, setSavedMessage] = useState('');

  if (!user) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centered}>
          <Text style={styles.subtitle}>
            Zaloguj się, aby zmienić ustawienia profilu.
          </Text>
          <Pressable
            style={styles.primaryButton}
            onPress={() => router.replace('/login')}
          >
            <Text style={styles.primaryButtonText}>Przejdź do logowania</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  async function handleSave() {
    if (!displayName.trim()) {
      setError('Nazwa wyświetlana nie może być pusta.');
      setSavedMessage('');
      return;
    }

    setError('');
    setSavedMessage('');
    setSaving(true);
    try {
      await updateProfile({ displayName, isPublic });
      setSavedMessage('Zapisano zmiany profilu.');
    } catch (err) {
      setError(err.message || 'Nie udało się zapisać zmian.');
    } finally {
      setSaving(false);
    }
  }

  async function performDelete() {
    setDeleting(true);
    setError('');
    try {
      await deleteAccount();
      router.replace('/');
    } catch (err) {
      setError(err.message || 'Nie udało się usunąć konta.');
      setDeleting(false);
    }
  }

  function handleDeletePress() {
    if (Platform.OS === 'web') {
      if (window.confirm('Czy na pewno chcesz usunąć konto?')) {
        performDelete();
      }
      return;
    }

    Alert.alert(
      'Usuń konto',
      'Czy na pewno chcesz trwale usunąć swoje konto?',
      [
        { text: 'Anuluj', style: 'cancel' },
        { text: 'Usuń', style: 'destructive', onPress: performDelete },
      ]
    );
  }

  const busy = saving || deleting;

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.card}>
            <View style={styles.header}>
              <Text style={styles.title}>Zaawansowane</Text>
              <Text style={styles.subtitle}>
                Edycja profilu, prywatność i zarządzanie kontem
              </Text>
            </View>

            {error ? (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            {savedMessage ? (
              <View style={styles.successBox}>
                <Text style={styles.successText}>{savedMessage}</Text>
              </View>
            ) : null}

            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Nazwa wyświetlana</Text>
              <TextInput
                style={styles.input}
                value={displayName}
                onChangeText={setDisplayName}
                placeholder="Twoja nazwa"
                placeholderTextColor="#9ca3af"
                editable={!busy}
              />
            </View>

            <View style={styles.switchRow}>
              <View style={styles.switchTextGroup}>
                <Text style={styles.label}>Profil publiczny</Text>
                <Text style={styles.helperText}>
                  {isPublic
                    ? 'Inni użytkownicy mogą zobaczyć Twój profil i trasy.'
                    : 'Twój profil jest prywatny i widoczny tylko dla Ciebie.'}
                </Text>
              </View>
              <Switch
                value={isPublic}
                onValueChange={setIsPublic}
                disabled={busy}
              />
            </View>

            <Pressable
              style={({ pressed }) => [
                styles.primaryButton,
                busy && styles.buttonDisabled,
                pressed && !busy && styles.buttonPressed,
              ]}
              onPress={handleSave}
              disabled={busy}
            >
              {saving ? (
                <ActivityIndicator color="#ffffff" />
              ) : (
                <Text style={styles.primaryButtonText}>Zapisz zmiany</Text>
              )}
            </Pressable>

            <Pressable
              style={styles.deleteButton}
              onPress={handleDeletePress}
              disabled={busy}
            >
              {deleting ? (
                <ActivityIndicator color="#b91c1c" />
              ) : (
                <Text style={styles.deleteButtonText}>Usuń konto</Text>
              )}
            </Pressable>

            <Pressable
              style={styles.backButton}
              onPress={() => router.back()}
              disabled={busy}
            >
              <Text style={styles.backButtonText}>Wróć</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  flex: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 16,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 16,
  },
  header: {
    gap: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 14,
    color: '#475569',
  },
  errorBox: {
    backgroundColor: '#fef2f2',
    borderWidth: 1,
    borderColor: '#fecaca',
    borderRadius: 10,
    padding: 12,
  },
  errorText: {
    color: '#b91c1c',
    fontSize: 13,
  },
  successBox: {
    backgroundColor: '#f0fdf4',
    borderWidth: 1,
    borderColor: '#bbf7d0',
    borderRadius: 10,
    padding: 12,
  },
  successText: {
    color: '#15803d',
    fontSize: 13,
  },
  fieldGroup: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#334155',
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 16,
    color: '#0f172a',
    backgroundColor: '#f8fafc',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 4,
  },
  switchTextGroup: {
    flex: 1,
    gap: 2,
  },
  helperText: {
    fontSize: 12,
    color: '#64748b',
    lineHeight: 16,
  },
  primaryButton: {
    height: 50,
    borderRadius: 10,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  deleteButton: {
    height: 46,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#fecaca',
    backgroundColor: '#fef2f2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButtonText: {
    color: '#b91c1c',
    fontSize: 15,
    fontWeight: '600',
  },
  backButton: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  backButtonText: {
    color: '#64748b',
    fontSize: 14,
    fontWeight: '500',
  },
});
