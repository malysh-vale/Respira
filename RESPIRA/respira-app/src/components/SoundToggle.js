import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '../constants/colors';

export default function SoundToggle({ enabled, onToggle }) {
  return (
    <Pressable
      onPress={onToggle}
      style={[styles.button, enabled && styles.buttonActive]}
    >
      <Text style={styles.text}>{enabled ? 'Sonido: ON' : 'Sonido: OFF'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderWidth: 1,
    borderColor: colors.muted,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  buttonActive: {
    borderColor: colors.primary,
    backgroundColor: 'rgba(138, 227, 197, 0.12)',
  },
  text: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
});
