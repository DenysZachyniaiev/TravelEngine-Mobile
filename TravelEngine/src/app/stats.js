import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/auth';
import { getTravelStatsRequest } from '../services/api';

export default function StatsScreen() {
  const { user, token } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadStats() {
      if (!user) {
        setLoading(false);
        return;
      }

      setLoading(true);
      setError('');
      try {
        const data = await getTravelStatsRequest(token);
        if (active) {
          setStats(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Nie udało się pobrać statystyk.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadStats();
    return () => {
      active = false;
    };
  }, [user, token]);

  if (!user) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centered}>
          <Text style={styles.subtitle}>
            Zaloguj się, aby zobaczyć swoje statystyki podróżnicze.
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

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Statystyki podróżnicze</Text>
          <Text style={styles.subtitle}>
            Podsumowanie Twoich podróży ({user.displayName || user.email})
          </Text>
        </View>

        {loading ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#2563eb" />
          </View>
        ) : error ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : stats ? (
          <View style={styles.content}>
            <View style={styles.grid}>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{stats.totalTrips}</Text>
                <Text style={styles.statLabel}>Podróże</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{stats.countriesVisited}</Text>
                <Text style={styles.statLabel}>Kraje</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{stats.citiesVisited}</Text>
                <Text style={styles.statLabel}>Miasta</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{stats.totalDays}</Text>
                <Text style={styles.statLabel}>Dni w trasie</Text>
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Wyróżnienia</Text>
              <View style={styles.row}>
                <Text style={styles.rowLabel}>Łączny dystans</Text>
                <Text style={styles.rowValue}>
                  {stats.totalDistanceKm.toLocaleString('pl-PL')} km
                </Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.rowLabel}>Ulubiony kierunek</Text>
                <Text style={styles.rowValue}>{stats.favoriteDestination}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.rowLabel}>Najdłuższa podróż</Text>
                <Text style={styles.rowValue}>{stats.longestTripDays} dni</Text>
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Podróże wg regionów</Text>
              {stats.regions.map((region) => (
                <View key={region.name} style={styles.row}>
                  <Text style={styles.rowLabel}>{region.name}</Text>
                  <Text style={styles.rowValue}>{region.trips}</Text>
                </View>
              ))}
            </View>
          </View>
        ) : null}

        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Wróć</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 16,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 24,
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
  loadingBox: {
    paddingVertical: 40,
    alignItems: 'center',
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
  content: {
    gap: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 4,
  },
  statValue: {
    fontSize: 26,
    fontWeight: '700',
    color: '#2563eb',
  },
  statLabel: {
    fontSize: 13,
    color: '#475569',
    fontWeight: '500',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowLabel: {
    fontSize: 14,
    color: '#475569',
  },
  rowValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0f172a',
  },
  primaryButton: {
    height: 48,
    borderRadius: 10,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
  backButton: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  backButtonText: {
    color: '#64748b',
    fontSize: 14,
    fontWeight: '500',
  },
});
