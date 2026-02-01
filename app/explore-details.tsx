import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ExploreDetailsScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.topRow}>
          <Pressable onPress={() => router.back()} style={({ pressed }) => [styles.backButton, pressed && styles.backPressed]}>
            <Ionicons name="chevron-back" size={22} color="#111" />
            <Text style={styles.backText}>Retour</Text>
          </Pressable>
        </View>

  <Text style={styles.title}>Chateau de Sibourg</Text>
  <Text style={styles.subtitle}>Escapade de 20min</Text>

  <Image source={require('@/assets/images/CHATEAU.jpeg')} style={styles.heroImage} contentFit="cover" />

        <View style={styles.ratingRow}>
          <Ionicons name="star" size={22} color="#111" />
          <Ionicons name="star" size={22} color="#111" />
          <Ionicons name="star" size={22} color="#111" />
          <Ionicons name="star" size={22} color="#111" />
          <Ionicons name="star-outline" size={22} color="#111" />
        </View>

        <Text style={styles.description}>
          Le château de Sibourg est postérieur à 1850, mais le petit hameau attenant est plus ancien. Il a conservé une bergerie et des
          vestiges de moulin, d’écurie et de maçonnerie, inclus dans des agrandissements récents.
        </Text>

        <Pressable
          onPress={() => router.push('/waze')}
          style={({ pressed }) => [styles.cta, pressed && styles.ctaPressed]}
        >
          <Text style={styles.ctaText}>Voir l'itinéraire</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 36,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: 12,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#d8d8d8',
  },
  backPressed: {
    transform: [{ scale: 0.99 }],
  },
  backText: {
    color: '#111',
    fontWeight: '700',
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#111',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#111',
    opacity: 0.75,
    marginBottom: 8,
  },
  heroImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#d8d8d8',
  },
  ratingRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 14,
  },
  description: {
    fontSize: 18,
    lineHeight: 24,
    color: '#111',
    opacity: 0.92,
    marginBottom: 18,
  },
  cta: {
    alignSelf: 'flex-start',
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#1a1a1a',
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  ctaPressed: {
    transform: [{ scale: 0.99 }],
  },
  ctaText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111',
  },
});
