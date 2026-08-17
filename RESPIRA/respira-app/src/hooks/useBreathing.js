import { useState, useEffect, useRef, useCallback } from 'react';
import { Animated, Easing } from 'react-native';
import * as Haptics from 'expo-haptics';

export const BREATHING_PATTERNS = {
  '4-7-8': { inhale: 4000, hold: 7000, exhale: 8000, name: 'Calma profunda' },
  '4-4-4': { inhale: 4000, hold: 4000, exhale: 4000, name: 'Equilibrio' },
  '6-0-6': { inhale: 6000, hold: 0, exhale: 6000, name: 'Relajación suave' },
};

export const useBreathing = (patternKey = '4-4-4') => {
  const pattern = BREATHING_PATTERNS[patternKey];
  const [phase, setPhase] = useState('ready'); // ready, inhale, hold, exhale
  const [cycleCount, setCycleCount] = useState(0);
  const [isActive, setIsActive] = useState(false);
  
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(0.6)).current;
  const phaseTimer = useRef(null);

  const runCycle = useCallback(() => {
    if (!isActive) return;
    
    // INHALE
    setPhase('inhale');
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1.8,
        duration: pattern.inhale,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: pattern.inhale,
        useNativeDriver: true,
      }),
    ]).start(() => {
      if (!isActive) return;
      
      // HOLD (si aplica)
      if (pattern.hold > 0) {
        setPhase('hold');
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        
        phaseTimer.current = setTimeout(() => {
          if (!isActive) return;
          startExhale();
        }, pattern.hold);
      } else {
        startExhale();
      }
    });
  }, [isActive, pattern, scaleAnim, opacityAnim]);

  const startExhale = useCallback(() => {
    if (!isActive) return;
    
    setPhase('exhale');
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    Animated.parallel([
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: pattern.exhale,
        easing: Easing.inOut(Easing.sin),
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0.6,
        duration: pattern.exhale,
        useNativeDriver: true,
      }),
    ]).start(() => {
      if (!isActive) return;
      setCycleCount(c => c + 1);
      runCycle();
    });
  }, [isActive, pattern, scaleAnim, opacityAnim, runCycle]);

  const start = useCallback(() => {
    setIsActive(true);
    setPhase('inhale');
    setCycleCount(0);
    runCycle();
  }, [runCycle]);

  const stop = useCallback(() => {
    setIsActive(false);
    setPhase('ready');
    if (phaseTimer.current) clearTimeout(phaseTimer.current);
    scaleAnim.setValue(1);
    opacityAnim.setValue(0.6);
  }, [scaleAnim, opacityAnim]);

  const getPhaseText = () => {
    switch(phase) {
      case 'inhale': return 'Inhala...';
      case 'hold': return 'Mantén...';
      case 'exhale': return 'Exhala...';
      default: return 'Toca para comenzar';
    }
  };

  const getPhaseColor = () => {
    switch(phase) {
      case 'inhale': return '#5fb3a3';
      case 'hold': return '#4a90d9';
      case 'exhale': return '#7cb87c';
      default: return '#ffffff';
    }
  };

  return {
    phase,
    cycleCount,
    isActive,
    scaleAnim,
    opacityAnim,
    start,
    stop,
    getPhaseText,
    getPhaseColor,
  };
};