import React from 'react';
import { View, Animated, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../constants/colors';

const BreathingCircle = ({ 
  scaleAnim, 
  opacityAnim, 
  phase, 
  phaseText, 
  phaseColor,
  onPress,
  cycleCount 
}) => {
  return (
    <TouchableOpacity 
      activeOpacity={0.8} 
      onPress={onPress}
      style={styles.container}
    >
      {/* Círculos de fondo decorativos */}
      <Animated.View 
        style={[
          styles.outerRing,
          {
            transform: [{ scale: scaleAnim }],
            opacity: Animated.multiply(opacityAnim, 0.2),
          }
        ]} 
      />
      
      {/* Círculo principal */}
      <Animated.View
        style={[
          styles.circle,
          {
            transform: [{ scale: scaleAnim }],
            opacity: opacityAnim,
          }
        ]}
      >
        <LinearGradient
          colors={['#5fb3a3', '#4a90d9', '#7cb87c']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradient}
        >
          <Text style={styles.phaseText}>{phaseText}</Text>
          {cycleCount > 0 && (
            <Text style={styles.cycleText}>Ciclos: {cycleCount}</Text>
          )}
        </LinearGradient>
      </Animated.View>

      {/* Indicador de fase */}
      <View style={styles.phaseIndicator}>
        <View style={[styles.dot, { backgroundColor: phaseColor }]} />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 300,
    height: 300,
  },
  outerRing: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    borderWidth: 2,
    borderColor: COLORS.softGlow,
  },
  circle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    overflow: 'hidden',
    shadowColor: '#5fb3a3',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  gradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  phaseText: {
    color: COLORS.textLight,
    fontSize: 22,
    fontWeight: '300',
    letterSpacing: 2,
  },
  cycleText: {
    color: COLORS.textMuted,
    fontSize: 14,
    marginTop: 8,
  },
  phaseIndicator: {
    position: 'absolute',
    bottom: 20,
    flexDirection: 'row',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});

export default BreathingCircle;