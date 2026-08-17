import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../constants/colors';
import { BREATHING_PATTERNS } from '../hooks/useBreathing';

const HomeScreen = ({ navigation }) => {
  return (
    <LinearGradient
      colors={[COLORS.deepOcean, '#0f2847']}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Respira</Text>
        <Text style={styles.subtitle}>Encuentra tu calma</Text>
      </View>

      <ScrollView 
        style={styles.patternsContainer}
        contentContainerStyle={styles.patternsContent}
        showsVerticalScrollIndicator={false}
      >
        {Object.entries(BREATHING_PATTERNS).map(([key, pattern]) => (
          <TouchableOpacity
            key={key}
            style={styles.patternCard}
            onPress={() => navigation.navigate('Breathing', { pattern: key })}
            activeOpacity={0.7}
          >
            <LinearGradient
              colors={['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.05)']}
              style={styles.cardGradient}
            >
              <Text style={styles.patternName}>{pattern.name}</Text>
              <Text style={styles.patternTiming}>
                {pattern.inhale/1000}s · {pattern.hold/1000}s · {pattern.exhale/1000}s
              </Text>
              <Text style={styles.patternDesc}>
                {key === '4-7-8' ? 'Ideal para momentos de alta ansiedad' :
                 key === '4-4-4' ? 'Perfecto para equilibrar tu día' :
                 'Suave y relajante, sin retención'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={[styles.patternCard, styles.gardenCard]}
          onPress={() => navigation.navigate('Garden')}
          activeOpacity={0.7}
        >
          <LinearGradient
            colors={['rgba(124,184,124,0.3)', 'rgba(124,184,124,0.1)']}
            style={styles.cardGradient}
          >
            <Text style={styles.patternName}>🌿 Mi Jardín</Text>
            <Text style={styles.patternDesc}>
              Un espacio visual para cultivar tu calma
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>

      <Text style={styles.footer}>
        Sin presión. Sin puntuación. Solo tú.
      </Text>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 80,
    paddingHorizontal: 30,
    marginBottom: 20,
  },
  title: {
    fontSize: 48,
    color: COLORS.textLight,
    fontWeight: '200',
    letterSpacing: 4,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textMuted,
    marginTop: 8,
    letterSpacing: 1,
  },
  patternsContainer: {
    flex: 1,
  },
  patternsContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  patternCard: {
    marginBottom: 16,
    borderRadius: 20,
    overflow: 'hidden',
  },
  gardenCard: {
    marginTop: 10,
  },
  cardGradient: {
    padding: 24,
  },
  patternName: {
    fontSize: 22,
    color: COLORS.textLight,
    fontWeight: '400',
    marginBottom: 8,
  },
  patternTiming: {
    fontSize: 14,
    color: COLORS.calmBlue,
    marginBottom: 8,
    letterSpacing: 1,
  },
  patternDesc: {
    fontSize: 14,
    color: COLORS.textMuted,
    lineHeight: 20,
  },
  footer: {
    textAlign: 'center',
    color: COLORS.textMuted,
    fontSize: 12,
    paddingBottom: 30,
    letterSpacing: 0.5,
  },
});

export default HomeScreen;