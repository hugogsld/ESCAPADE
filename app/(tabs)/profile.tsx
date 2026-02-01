import { useMemo, useRef, useState } from 'react';
import { Alert, Animated, Easing, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ProfileScreen() {
  const options = useMemo(
    () => [
      { id: 'castle', emoji: '🏰' },
      { id: 'bar', emoji: '🍻' },
      { id: 'park', emoji: '🌳' },
      { id: 'museum', emoji: '🖼️' },
      { id: 'city', emoji: '🏙️' },
    ],
    []
  );

  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [mode, setMode] = useState<'select' | 'recap' | 'success'>('select');

  const successScale = useRef(new Animated.Value(0)).current;
  const successOpacity = useRef(new Animated.Value(0)).current;

  const toggle = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selectionCount = selectedIds.size;

  const handleValidate = () => {
    if (selectionCount === 0) {
      Alert.alert('Sélection', 'Veuillez sélectionner au moins une option.');
      return;
    }
    setMode('recap');
  };

  const handleConfirm = () => {
    // run success animation
    setMode('success');
    successScale.setValue(0);
    successOpacity.setValue(0);
    Animated.parallel([
      Animated.timing(successScale, { toValue: 1, duration: 450, easing: Easing.out(Easing.back(1.2)), useNativeDriver: true }),
      Animated.timing(successOpacity, { toValue: 1, duration: 350, easing: Easing.in(Easing.ease), useNativeDriver: true }),
    ]).start();
    // after a short delay return to the recap view so the user can still modify their choices
    setTimeout(() => {
      setMode('recap');
    }, 1000);
  };

  const handleModify = () => setMode('select');

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Futures Escapades</Text>
          <Text style={styles.subtitle}>Sélectionnes tes choix</Text>
        </View>

        {mode === 'select' && (
          <View style={styles.cards}>
          {options.map((o) => {
            const isSelected = selectedIds.has(o.id);
            return (
              <Pressable
                key={o.id}
                onPress={() => toggle(o.id)}
                style={({ pressed, hovered }) => [
                  styles.card,
                  isSelected && styles.cardSelected,
                  hovered && styles.cardHovered,
                  pressed && styles.cardPressed,
                ]}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
              >
                {isSelected && (
                  <View style={styles.checkBadge}>
                    <Text style={styles.checkText}>✓</Text>
                  </View>
                )}
                <View style={styles.iconWrapper}>
                  <Text style={styles.cardEmoji}>{o.emoji}</Text>
                </View>
              </Pressable>
            );
          })}
          </View>
        )}

        {mode === 'recap' && (
          <View style={styles.recapWrap}>
            <Text style={styles.recapTitle}>Récapitulatif</Text>
            <View style={styles.recapCard}>
              {options
                .filter((o) => selectedIds.has(o.id))
                .map((o) => (
                  <View key={o.id} style={styles.recapItem}>
                    <Text style={styles.cardEmoji}>{o.emoji}</Text>
                    <Text style={styles.recapText}>{o.id}</Text>
                  </View>
                ))}
            </View>
            <View style={styles.recapActions}>
              <Pressable onPress={handleModify} style={styles.secondaryButton}>
                <Text style={styles.secondaryButtonText}>Modifier</Text>
              </Pressable>
              <Pressable onPress={handleConfirm} style={styles.primaryButton}>
                <Text style={styles.primaryButtonText}>OK</Text>
              </Pressable>
            </View>
          </View>
        )}

        {mode === 'success' && (
          <View style={styles.successWrap} pointerEvents="none">
            <Animated.View
              style={[
                styles.successBadge,
                { transform: [{ scale: successScale }], opacity: successOpacity },
              ]}
            >
              <Text style={styles.successCheck}>✓</Text>
            </Animated.View>
            <Text style={styles.successText}>Sélection enregistrée</Text>
          </View>
        )}
        <View style={styles.footer}>
          {mode === 'select' && (
            <Pressable
              onPress={handleValidate}
              disabled={selectionCount === 0}
              style={({ pressed }) => [
                styles.validateButton,
                selectionCount === 0 && styles.validateButtonDisabled,
                pressed && selectionCount > 0 && styles.validateButtonPressed,
              ]}
            >
              <Text style={styles.validateButtonText}>Valider ma sélection</Text>
            </Pressable>
          )}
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
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 28,
    flexGrow: 1,
  },
  header: {
    gap: 12,
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'center',
    color: '#111',
  },
  subtitle: {
    fontSize: 18,
    lineHeight: 24,
    textAlign: 'center',
    color: '#111',
    opacity: 0.75,
    maxWidth: 320,
  },
  cards: {
    marginTop: 16,
    gap: 14,
    alignItems: 'center',
    flexGrow: 1,
    justifyContent: 'center',
  },
  card: {
    width: '100%',
    height: 78,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#d8d8d8',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  cardHovered: {
    borderColor: '#111',
  },
  cardSelected: {
    borderColor: '#22c55e',
    borderWidth: 2,
  },
  cardPressed: {
    transform: [{ scale: 0.995 }],
  },
  checkBadge: {
    position: 'absolute',
    top: 10,
    right: 12,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#22c55e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkText: {
    color: '#fff',
    fontWeight: '900',
    fontSize: 14,
    lineHeight: 14,
  },
  iconWrapper: {
    padding: 8,
    borderRadius: 6,
  },
  cardEmoji: {
    fontSize: 34,
  },
  footer: {
    alignItems: 'center',
    paddingTop: 10,
  },
  validateButton: {
    paddingVertical: 14,
    paddingHorizontal: 26,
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
  validateButtonPressed: {
    transform: [{ scale: 0.99 }],
  },
  validateButtonDisabled: {
    opacity: 0.45,
  },
  validateButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111',
  },
  recapWrap: {
    marginTop: 12,
    paddingHorizontal: 6,
  },
  recapTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111',
    marginBottom: 8,
  },
  recapCard: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e6e6e6',
    padding: 12,
    backgroundColor: '#fff',
  },
  recapItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 6,
  },
  recapText: {
    fontSize: 16,
    color: '#111',
    textTransform: 'capitalize',
  },
  recapActions: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  secondaryButton: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
  },
  secondaryButtonText: {
    color: '#111',
    fontWeight: '700',
  },
  primaryButton: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
    backgroundColor: '#22c55e',
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '800',
  },
  successWrap: {
    marginTop: 18,
    alignItems: 'center',
  },
  successBadge: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: '#22c55e',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  successCheck: {
    color: '#fff',
    fontSize: 34,
    fontWeight: '900',
  },
  successText: {
    fontSize: 16,
    color: '#111',
    fontWeight: '700',
  },
});
