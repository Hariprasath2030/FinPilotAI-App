import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const architectureLayers = [
  {
    title: 'Routes',
    description: 'Expo Router screens and navigation layouts live in src/app.',
  },
  {
    title: 'Features',
    description: 'Finance domains are grouped under src/features for focused ownership.',
  },
  {
    title: 'Shared services',
    description: 'Backend, authentication, and notifications integrations live in src/services.',
  },
];

export default function ModulesScreen() {
  return (
    <ThemedView style={styles.screen}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content}>
          <ThemedText style={styles.eyebrow}>FINPILOT FOUNDATION</ThemedText>
          <ThemedText style={styles.title}>Built in focused modules</ThemedText>
          <ThemedText themeColor="textSecondary" style={styles.description}>
            The mobile client is organized to keep screens, finance features, and backend
            integrations separate as the app grows.
          </ThemedText>

          <View style={styles.list}>
            {architectureLayers.map((layer, index) => (
              <View key={layer.title} style={styles.layerCard}>
                <ThemedText style={styles.layerIndex}>0{index + 1}</ThemedText>
                <View style={styles.layerCopy}>
                  <ThemedText style={styles.layerTitle}>{layer.title}</ThemedText>
                  <ThemedText themeColor="textSecondary" style={styles.layerDescription}>
                    {layer.description}
                  </ThemedText>
                </View>
              </View>
            ))}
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
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 24,
  },
  eyebrow: {
    color: '#22D3EE',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.8,
  },
  title: {
    marginTop: 16,
    color: '#F8FAFC',
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.8,
    lineHeight: 38,
  },
  description: {
    marginTop: 12,
    fontSize: 15,
    lineHeight: 23,
  },
  list: {
    gap: 12,
    marginTop: 32,
  },
  layerCard: {
    flexDirection: 'row',
    gap: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#263149',
    borderRadius: 18,
    backgroundColor: '#151D2E',
  },
  layerIndex: {
    paddingTop: 2,
    color: '#7C5CFC',
    fontSize: 13,
    fontWeight: '700',
  },
  layerCopy: {
    flex: 1,
    gap: 6,
  },
  layerTitle: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: '600',
  },
  layerDescription: {
    fontSize: 13,
    lineHeight: 19,
  },
});
