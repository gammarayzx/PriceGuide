import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';

export default function ScanEverything() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanning, setScanning] = useState(false);
  const cameraRef = useRef(null);
  const navigation = useNavigation();

  useEffect(() => {
    if (!permission) requestPermission();
  }, [permission]);

  const handleScan = async () => {
    if (!cameraRef.current || scanning) return;
    setScanning(true);
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.8 });
      navigation.navigate('Wizard', { imageUri: photo.uri });
    } catch (e) {
      Alert.alert('Scan Failed', e.message);
    }
    setScanning(false);
  };

  if (!permission) return <View style={styles.container} />;
  if (!permission.granted) {
    return (
      <LinearGradient colors={['#000000', '#0a0a0a']} style={styles.container}>
        <Text style={styles.permissionText}>Camera access needed</Text>
        <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
          <Text style={styles.permissionButtonText}>GRANT PERMISSION</Text>
        </TouchableOpacity>
      </LinearGradient>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing="back" />
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.scanButton, scanning && styles.scanButtonActive]}
          onPress={handleScan}
          disabled={scanning}
        >
          <Text style={styles.scanButtonText}>
            {scanning? 'SCANNING...' : 'SCAN EVERYTHING'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  camera: { flex: 1 },
  buttonContainer: { position: 'absolute', bottom: 40, width: '100%', alignItems: 'center' },
  scanButton: {
    backgroundColor: '#00FFFF',
    paddingHorizontal: 40,
    paddingVertical: 18,
    borderRadius: 30,
    shadowColor: '#00FFFF',
    shadowOpacity: 0.9,
    shadowRadius: 20,
    elevation: 20,
  },
  scanButtonActive: { backgroundColor: '#00AAAA' },
  scanButtonText: { color: '#000', fontSize: 18, fontWeight: '900', letterSpacing: 2 },
  permissionText: { color: '#00FFFF', fontSize: 18, textAlign: 'center', marginBottom: 30, marginTop: 200 },
  permissionButton: { backgroundColor: '#00FFFF', paddingHorizontal: 30, paddingVertical: 15, borderRadius: 25, alignSelf: 'center' },
  permissionButtonText: { color: '#000', fontWeight: '900', fontSize: 16 },
});