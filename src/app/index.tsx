import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.brandRow}>
            <View style={styles.brandMark}>
              <ThemedText style={styles.brandMarkText}>F</ThemedText>
            </View>
            <ThemedText style={styles.brandName}>FinPilot AI</ThemedText>
          </View>

          <View style={styles.hero}>
            <ThemedText style={styles.eyebrow}>PERSONAL FINANCE, IN FOCUS</ThemedText>
            <ThemedText style={styles.title}>Your finances,{'\n'}in focus.</ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.description}>
              A secure mobile home for understanding, organizing, and planning your finances.
            </ThemedText>
          </View>

          <View style={styles.statusCard}>
            <View style={styles.statusRow}>
              <View style={styles.statusDot} />
              <ThemedText style={styles.statusTitle}>App foundation is ready</ThemedText>
            </View>
            <ThemedText themeColor="textSecondary" style={styles.statusDescription}>
              This starting screen uses no sample financial figures. Account data will appear here
              after the FastAPI service is connected in a later phase.
            </ThemedText>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#080B14',
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 28,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  brandMark: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    backgroundColor: '#7C5CFC',
  },
  brandMarkText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
  },
  brandName: {
    color: '#F8FAFC',
    fontSize: 17,
    fontWeight: '700',
  },
  hero: {
    gap: 16,
    paddingVertical: 48,
  },
  eyebrow: {
    color: '#22D3EE',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.8,
  },
  title: {
    color: '#F8FAFC',
    fontSize: 46,
    fontWeight: '700',
    letterSpacing: -1.5,
    lineHeight: 52,
  },
  description: {
    maxWidth: 340,
    fontSize: 16,
    lineHeight: 25,
  },
  statusCard: {
    gap: 12,
    padding: 20,
    borderColor: '#263149',
    borderWidth: 1,
    borderRadius: 20,
    backgroundColor: '#151D2E',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#22C55E',
  },
  statusTitle: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: '600',
  },
  statusDescription: {
    fontSize: 13,
    lineHeight: 20,
  },
});
