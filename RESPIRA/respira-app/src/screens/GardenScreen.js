import React, { useState, useCallback } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../constants/colors';

const PLANT_TYPES = [
  { emoji: '🌱', name: 'Semilla', color: '#7cb87c' },
  { emoji: '🌿', name: 'Hierba', color: '#5fb3a3' },
  { emoji: '🌸', name: 'Flor', color: '#e8a0bf' },
  { emoji: '🌳', name: 'Árbol', color: '#4a7c59' },
  { emoji: '✨', name: 'Luz', color: '#ffd700' },
];

const GardenScreen = ({ navigation }) => {
  const [plants, setPlants] = useState([]);
  const [selectedPlant, setSelectedPlant] = useState(0);

  const addPlant = useCallback((x, y) => {
    const newPlant = {
      id: Date.now(),
      x,
      y,
      type: PLANT_TYPES[selectedPlant],
      scale: new Animated.Value(0),
    };
    
    setPlants(prev => [...prev, newPlant]);
    
    Animated.spring(newPlant.scale, {
      toValue: 1,
      friction: 5,
      useNativeDriver: true,
    }).start();
  }, [selectedPlant]);

  return (
    <LinearGradient
      colors={['#1a3a52', '#0f2847']}
      style={styles.container}
    >
      {/* Selector de plantas */}
      <View style={styles.toolbar}>
        {PLANT_TYPES.map((plant, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.plantButton,
              selectedPlant === index && styles.selectedPlant
            ]}
            onPress={() => setSelectedPlant(index)}
          >
            <Text style={styles.plantEmoji}>{plant.emoji}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Área del jardín */}
      <TouchableOpacity
        style={styles.garden}
        activeOpacity={1}
        onPress={(e) => {
          const { locationX, locationY } = e.nativeEvent;
          addPlant(locationX, locationY);
        }}
      >
        {plants.map(plant => (
          <Animated.View
            key={plant.id}
            style={[
              styles.plant,
              {
                left: plant.x - 20,
                top: plant.y - 20,
                transform: [{ scale: plant.scale }],
              }
            ]}
          >
            <Text style={styles.plantEmojiLarge}>{plant.type.emoji}</Text>
          </Animated.View>
        ))}
        
        <Text style={styles.hint}>
          {plants.length === 0 
            ? 'Toca en cualquier lugar para plantar algo bello' 
            : 'Sigue tocando para cultivar tu jardín'}
        </Text>
      </TouchableOpacity>

      {/* Contador */}
      <View style={styles.footer}>
        <Text style={styles.countText}>
          {plants.length} {plants.length === 1 ? 'planta' : 'plantas'} en tu jardín
        </Text>
        <TouchableOpacity 
          style={styles.clearButton}
          onPress={() => setPlants([])}
        >
          <Text style={styles.clearText}>Limpiar jardín</Text>
        </TouchableOpacity>
      </View>

      {/* Volver */}
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>← Volver</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingTop: 60,
    paddingBottom: 20,
    gap: 12,
  },
  plantButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  selectedPlant: {
    borderColor: 'rgba(255,255,255,0.5)',
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  plantEmoji: {
    fontSize: 24,
},
  garden: {
    flex: 1,
    margin: 20,
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 20,
    overflow: 'hidden',
  },
  plant: {
    position: 'absolute',
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plantEmojiLarge: {
    fontSize: 32,
  },
  hint: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    textAlign: 'center',
    color: COLORS.textMuted,
    fontSize: 14,
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 30,
    paddingTop: 10,
  },
  countText: {
    color: COLORS.textLight,
    fontSize: 14,
    marginBottom: 10,
  },
  clearButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  clearText: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  backButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    padding: 10,
  },
  backText: {
    color: COLORS.textLight,
    fontSize: 16,
  },
});

export default GardenScreen;