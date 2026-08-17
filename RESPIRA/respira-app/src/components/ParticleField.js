import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

const Particle = ({ delay }) => {
  const anim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(anim, {
          toValue: 1,
          duration: 8000 + Math.random() * 4000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const translateY = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [height + 50, -50],
  });
  
  const translateX = anim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [
      Math.random() * width,
      Math.random() * width,
      Math.random() * width,
    ],
  });
  
  const opacity = anim.interpolate({
    inputRange: [0, 0.2, 0.8, 1],
    outputRange: [0, 0.6, 0.6, 0],
  });

  const size = 2 + Math.random() * 4;

  return (
    <Animated.View
      style={[
        styles.particle,
        {
          width: size,
          height: size,
          transform: [{ translateX }, { translateY }],
          opacity,
        },
      ]}
    />
  );
};

const ParticleField = () => {
  const particles = Array.from({ length: 20 }, (_, i) => i);
  
  return (
    <View style={styles.container} pointerEvents="none">
      {particles.map(i => (
        <Particle key={i} delay={i * 400} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  particle: {
    position: 'absolute',
    backgroundColor: 'rgba(255,255,255,0.6)',
    borderRadius: 50,
  },
});

export default ParticleField;