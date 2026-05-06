import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LogoHeader from '../components/LogoHeader';
import Colors from '../constants/Colors';

export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <LogoHeader variant="hero" />

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.glowButton}
          onPress={() => navigation.navigate('ScanEverything')}
        >
          <Text style={styles.buttonText}>SCAN ANYTHING</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.glowButton}>
          <Text style={styles.buttonText}>MY COLLECTION</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 80,
    left: 20,
    right: 20,
    gap: 20,
  },
  glowButton: {
    backgroundColor: 'rgba(0, 255, 255, 0.2)', // See-through cyan
    padding: 24,
    borderRadius: 16,
    borderWidth: 3,
    borderColor: '#00FFFF',
    alignItems: 'center',
    shadowColor: '#00FFFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 20,
    elevation: 20,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 2,
  },
});