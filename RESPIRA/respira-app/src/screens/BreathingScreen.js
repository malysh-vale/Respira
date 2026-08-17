import React, { useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';

import BreathingCircle from '../components/BreathingCircle';
import ParticleField from '../components/ParticleField';
import SoundToggle from '../components/SoundToggle';
import { COLORS } from '../constants/colors';
import { useBreathing } from '../hooks/useBreathing';

const BreathingScreen = ({ route }) => {
  const [soundOn, setSoundOn] = useState(true);
  const patternKey = route?.params?.pattern || '4-4-4';
  const {
    isActive,
    cycleCount,
    start,
    stop,
    scaleAnim,
    opacityAnim,
    getPhaseText,
    getPhaseColor,
  } = useBreathing(patternKey);

  const handlePress = () => {
    if (isActive) {
      stop();
      return;
    }
    start();
  };

  return (
    <View style={styles.screen}>
      <ParticleField />

      <Text style={styles.header}>Sesión de respiración</Text>

      <BreathingCircle
        scaleAnim={scaleAnim}
        opacityAnim={opacityAnim}
        phase={isActive ? getPhaseText() : 'ready'}
        phaseText={getPhaseText()}
        phaseColor={getPhaseColor()}
        onPress={handlePress}
        cycleCount={cycleCount}
      />

      <Text style={styles.caption}>{soundOn ? 'Sonido activo' : 'Sonido apagado'}</Text>
      <SoundToggle enabled={soundOn} onToggle={() => setSoundOn((value) => !value)} />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    padding: 24,
  },
  header: {
    color: COLORS.textLight,
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 18,
  },
  caption: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 12,
    marginBottom: 12,
    letterSpacing: 1,
  },
});

export default BreathingScreen;