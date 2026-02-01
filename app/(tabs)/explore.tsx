import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function TabTwoScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.page}>
          <Text style={styles.pageTitle}>Mes escapades !</Text>

          <View style={styles.mapArea}>
            <View style={styles.franceWrapper}>
              <Image
                source={{
                  uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Carte_de_France_d%C3%A9partements.png/800px-Carte_de_France_d%C3%A9partements.png',
                }}
                style={styles.franceMap}
                contentFit="contain"
              />
              <Image source={require('../../assets/images/GOOD.png')} style={styles.goodDecoration} contentFit="contain" />
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Chateau de Sibourg</Text>
            <Text style={styles.quote}>
              “Super moment avec Marin, Noëlle et Gab, le château avec ses couleurs roses... très beau souvenir”
            </Text>

            <Pressable
              onPress={() => router.push('/explore-details')}
              style={({ pressed }) => [styles.cta, pressed && styles.ctaPressed]}
            >
              <Text style={styles.ctaText}>J’y retourne !</Text>
            </Pressable>
          </View>
        </View>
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
    flexGrow: 1,
  },
  page: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  pageTitle: {
    marginTop: 6,
    marginBottom: 10,
    fontSize: 30,
    fontWeight: '900',
    textAlign: 'center',
    color: '#111',
  },
  mapArea: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  franceMap: {
    width: '86%',
    height: 360,
  },
  franceWrapper: {
    width: '86%',
    height: 360,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  goodDecoration: {
    position: 'absolute',
    left: '50%',
    top: '50%',
    width: 360,
    height: 360,
    marginLeft: -180,
    marginTop: -180,
    opacity: 0.95,
    zIndex: 10,
  },
  card: {
    marginTop: 6,
    borderRadius: 14,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#d8d8d8',
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: '#111',
    marginBottom: 12,
  },
  quote: {
    fontSize: 18,
    lineHeight: 24,
    color: '#111',
    opacity: 0.9,
    marginBottom: 16,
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
