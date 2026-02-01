

import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, Easing, SafeAreaView, StyleSheet, Text, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function WazeScreen() {
  // Animation voiture
  const carAnim = useRef(new Animated.Value(0)).current;
  const [showTraffic, setShowTraffic] = useState(false);
  // Animation vitesse
  const speedAnim = useRef(new Animated.Value(108)).current;
  const [displaySpeed, setDisplaySpeed] = useState(108);

  useEffect(() => {
    carAnim.setValue(0);
  speedAnim.setValue(108);
    let isMounted = true;
    let animating = true;
    const animateSpeed = () => {
      if (!isMounted || !animating) return;
      const toValue = 103 + Math.random() * 7;
      Animated.timing(speedAnim, {
        toValue,
        duration: 2200 + Math.random() * 1800, // Durée plus longue pour une évolution très douce
        easing: Easing.inOut(Easing.quad),
        useNativeDriver: false,
      }).start(() => animateSpeed());
    };
    animateSpeed();
    Animated.timing(carAnim, {
      toValue: 1,
      duration: 4000,
      useNativeDriver: false,
    }).start(() => {
      setShowTraffic(true);
      animating = false;
      Animated.timing(speedAnim, {
        toValue: 108,
        duration: 500,
        useNativeDriver: false,
      }).start();
    });
    return () => { isMounted = false; animating = false; };
  }, []);

  useEffect(() => {
    const id = speedAnim.addListener(({ value }) => {
      setDisplaySpeed(Math.round(value));
    });
    return () => speedAnim.removeListener(id);
  }, [speedAnim]);

  // Chemin de la voiture (vertical)
  const carTop = carAnim.interpolate({ inputRange: [0, 1], outputRange: [420, 120] });

  return (
    <SafeAreaView style={styles.safe}>
      {/* En-tête natif (Détails + waze) géré par le router */}
      <View style={styles.mapWrap}>
        <View style={styles.mapMock}>
          {/* Route principale verticale */}
          <View style={styles.roadVertical} />
          {/* Voiture animée */}
          <Animated.View style={[styles.car, { top: carTop }]}> 
            <Ionicons name="navigate" size={99} color="#fff" style={{ textShadowColor: '#222', textShadowRadius: 4, transform: [{ translateX: -7 }, { rotate: '-45deg' }] }} />
          </Animated.View>
          {/* Embouteillage */}
      {/* Embouteillage modern, horizontal, fixed at bottom */}
      {showTraffic && (
              <View style={styles.trafficAlertModernAbsolute}>
          <Ionicons name="alert" size={22} color="#fff" style={{ marginRight: 10 }} />
          <Text style={styles.trafficTextModern}>Embouteillage</Text>
        </View>
      )}
          {/* Nom de la rue en bas */}
          <View style={styles.bottomBox}>
            <Text style={styles.bottomStreet}>Hack'in Saclay</Text>
          </View>
          {/* Infos vitesse et durée */}
          <View style={styles.infoBar}>
            <View style={styles.speedWrap}>
              <Animated.Text style={styles.speedValue}>{displaySpeed}</Animated.Text>
              <Text style={styles.speedUnit}>km/h</Text>
            </View>
            <View style={styles.timeWrap}>
              <Text style={styles.timeValue}>9:34</Text>
              <Text style={styles.timeSub}>5:02 h · 568 km</Text>
            </View>
            <View style={styles.iconWrap}>
              <Ionicons name="warning" size={28} color="#ffd600" style={{ backgroundColor: '#232a36', borderRadius: 16, padding: 2 }} />
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  trafficTextModern: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 18,
    letterSpacing: 0.5,
  },
  safe: { flex: 1, backgroundColor: '#181c23' },
  mapWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  mapMock: { width: width, maxWidth: 420, height: 600, backgroundColor: '#232a36', borderRadius: 0, borderWidth: 0, overflow: 'hidden', position: 'relative', marginTop: 0 },
  roadVertical: { position: 'absolute', left: width/2-20, top: 0, bottom: 0, width: 40, backgroundColor: '#00e0ff' },
  roadHorizontal: { position: 'absolute', left: 40, top: 260, width: width-80, height: 32, backgroundColor: '#00e0ff', borderRadius: 16, opacity: 0.5 },
  directionArrow: { position: 'absolute', left: width/2-22, top: 60, zIndex: 2, textShadowColor: '#000', textShadowRadius: 6 },
  directionBox: { position: 'absolute', left: 30, top: 20, backgroundColor: 'rgba(0,0,0,0.7)', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 8, zIndex: 2 },
  distance: { color: '#fff', fontWeight: '900', fontSize: 22, marginBottom: 2 },
  street: { color: '#00e0ff', fontWeight: '900', fontSize: 18 },
  car: { position: 'absolute', left: width/2-43, zIndex: 3, shadowColor: '#000', shadowOpacity: 0.4, shadowRadius: 8 },
  trafficAlert: { position: 'absolute', left: width/2+40, top: 300, backgroundColor: '#ef4444', borderRadius: 16, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 6, zIndex: 4 },
  trafficText: { color: '#fff', fontWeight: '700', marginLeft: 6 },
  trafficAlertModernAbsolute: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    marginHorizontal: 0,
    backgroundColor: '#ef4444',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 20,
    zIndex: 30,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 12,
  },
  // trafficTextModern and trafficAlertModernAbsolute defined only once
  bottomBox: { position: 'absolute', left: '50%', transform: [{ translateX: -90 }], bottom: 90, backgroundColor: '#232a36', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 8, flexDirection: 'row', alignItems: 'center', zIndex: 2, minWidth: 0, justifyContent: 'center', borderWidth: 2, borderColor: '#fff' },
  bottomStreet: { color: '#fff', fontWeight: '900', fontSize: 18, marginRight: 10 },
  bottomArrowWrap: { backgroundColor: '#00e0ff', borderRadius: 16, padding: 2 },
  infoBar: { position: 'absolute', left: 0, bottom: 0, width: width, height: 80, backgroundColor: '#181c23', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, zIndex: 5 },
  speedWrap: { alignItems: 'center', justifyContent: 'center' },
  speedValue: { color: '#fff', fontWeight: '900', fontSize: 28 },
  speedUnit: { color: '#fff', fontWeight: '600', fontSize: 14 },
  timeWrap: { alignItems: 'center', justifyContent: 'center' },
  timeValue: { color: '#fff', fontWeight: '900', fontSize: 28 },
  timeSub: { color: '#fff', fontWeight: '600', fontSize: 14 },
  iconWrap: { alignItems: 'center', justifyContent: 'center' },
});

