import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Easing, Pressable, Image as RNImage, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const [heroSize, setHeroSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const progress = useRef(new Animated.Value(0)).current;

  const AnimatedRNImage = useMemo(() => Animated.createAnimatedComponent(RNImage), []);

  useEffect(() => {
    progress.setValue(0);
    const anim = Animated.loop(
      Animated.timing(progress, {
        toValue: 1,
        duration: 30000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );

    anim.start();
    return () => anim.stop();
  }, [progress]);

  const path = useMemo(() => {
    const steps = 48;
    const w = heroSize.w;
    const h = heroSize.h;

    const start = { x: -20, y: h * 0.72 };
    const end = { x: w + 20, y: h * 0.12 };
    const control = { x: w * 0.55, y: h * 0.88 };

    const inputRange: number[] = [];
    const x: number[] = [];
    const y: number[] = [];

    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      const mt = 1 - t;

      const px = mt * mt * start.x + 2 * mt * t * control.x + t * t * end.x;
      const py = mt * mt * start.y + 2 * mt * t * control.y + t * t * end.y;

      inputRange.push(t);
      x.push(px);
      y.push(py);
    }

    const rot: string[] = [];
    for (let i = 0; i < x.length; i++) {
      const j = i === x.length - 1 ? i - 1 : i;
      const x1 = x[j];
      const y1 = y[j];
      const x2 = x[j + 1] ?? x[j];
      const y2 = y[j + 1] ?? y[j];
      const dx = x2 - x1;
      const dy = y2 - y1;
      const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
      rot.push(`${deg}deg`);
    }

    const segments: Array<{ x: number; y: number; len: number; rotDeg: number }> = [];
    for (let i = 0; i < x.length - 1; i++) {
      const x1 = x[i];
      const y1 = y[i];
      const x2 = x[i + 1];
      const y2 = y[i + 1];
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.max(8, Math.sqrt(dx * dx + dy * dy));
      const rotDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
      segments.push({ x: (x1 + x2) / 2, y: (y1 + y2) / 2, len, rotDeg });
    }

    return { inputRange, x, y, rot, segments };
  }, [heroSize.h, heroSize.w]);

  const carAnimStyle = useMemo(
    () => ({
      transform: [
        {
          translateX: progress.interpolate({
            inputRange: path.inputRange,
            outputRange: path.x,
          }),
        },
        {
          translateY: progress.interpolate({
            inputRange: path.inputRange,
            outputRange: path.y,
          }),
        },
        { translateX: -49.5 },
        { translateY: -49.5 },
      ],
    }),
    [path.inputRange, path.rot, path.x, path.y, progress]
  );

  const carRotateStyle = useMemo(
    () => ({
      transform: [
        {
          rotate: progress.interpolate({
            inputRange: path.inputRange,
            outputRange: path.rot,
          }),
        },
      ],
    }),
    [path.inputRange, path.rot, progress]
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View
          style={styles.hero}
          onLayout={(e) => {
            const { width, height } = e.nativeEvent.layout;
            if (width !== heroSize.w || height !== heroSize.h) setHeroSize({ w: width, h: height });
          }}
        >
          <Image source={require('@/assets/images/GOLF.png')} style={styles.golfIsland} contentFit="contain" />
          
          <View pointerEvents="none" style={styles.roadWrap}>
            {path.segments.map((s, idx) => (
              <View
                key={idx}
                style={[
                  styles.roadSegment,
                  {
                    width: s.len,
                    transform: [
                      { translateX: s.x },
                      { translateY: s.y },
                      { rotate: `${s.rotDeg}deg` },
                    ],
                  },
                ]}
              />
            ))}

            <Animated.View style={[styles.carMarker, carAnimStyle]}>
              <Animated.View style={carRotateStyle}>
                <AnimatedRNImage source={require('@/assets/images/blue-arrow.png')} style={styles.carMarkerImage} resizeMode="contain" />
              </Animated.View>
            </Animated.View>
          </View>
        </View>

        

        <View style={styles.ratingRow}>
          <Ionicons name="star" size={22} color="#111" />
          <Ionicons name="star" size={22} color="#111" />
          <Ionicons name="star" size={22} color="#111" />
          <Ionicons name="star" size={22} color="#111" />
          <Ionicons name="star-outline" size={22} color="#111" />
        </View>

        <View style={styles.card}>
          <View style={styles.cardContentRow}>
            <Image source={require('@/assets/images/CHATEAU.jpeg')} style={styles.chateauImage} contentFit="cover" />
            <View style={styles.chateauInfo}>
              <Text style={styles.cardTitle}>Chateau de Sibourg</Text>
              <View style={styles.chateauPhrase}>
                <Text style={styles.chateauPhraseText}>Éviter 1h d'embouteillage →{"\n"}Escapade de 20 minutes.</Text>
              </View>
            </View>
          </View>

          <Text style={styles.description}>
            Le château de Sibourg est postérieur à 1850, mais le petit hameau attenant est plus ancien. Il a conservé une bergerie et des
            vestiges de moulin, d’écurie et de maçonnerie, inclus dans des agrandissements récents.
          </Text>

          <Pressable onPress={() => router.push('/explore-details')} style={({ pressed }) => [styles.cta, pressed && styles.ctaPressed]}>
            <Text style={styles.ctaText}>J’y vais !</Text>
          </Pressable>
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
  },
  hero: {
    height: 290,
    justifyContent: 'flex-start',
  },
  golfIsland: {
    position: 'absolute',
    left: 18,
    top: 6,
    width: 180,
    height: 135,
  },
  marrePond: {
    position: 'absolute',
    right: 6,
    bottom: 6,
    width: 170,
    height: 110,
  },
  roadWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  roadSegment: {
    position: 'absolute',
    left: 0,
    top: 0,
    height: 10,
    marginLeft: -4,
    marginTop: -5,
    borderRadius: 6,
    backgroundColor: '#e7e7e7',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 1,
  },
  carMarker: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
  carMarkerImage: {
    width: 99,
    height: 99,
  },
  contextLine: {
    marginTop: 6,
    textAlign: 'center',
    fontSize: 14,
    color: '#111',
    opacity: 0.8,
  },
  card: {
    marginTop: 14,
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
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  headerEmoji: {
    fontSize: 26,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111',
  },
  placeImage: {
    width: 92,
    height: 92,
    borderRadius: 10,
    marginBottom: 14,
  },
  cardContentRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  chateauImage: {
    width: 92,
    height: 92,
    borderRadius: 10,
  },
  chateauInfo: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  chateauPhrase: {
    marginTop: 8,
    backgroundColor: '#e6f9ec',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  chateauPhraseText: {
    color: '#0b6b3b',
    fontSize: 14,
    fontWeight: '600',
  },
  description: {
    fontSize: 18,
    lineHeight: 24,
    color: '#111',
    opacity: 0.92,
    marginBottom: 18,
  },
  ratingRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 14,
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
