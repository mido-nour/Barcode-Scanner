import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';
import { CameraView, Camera } from 'expo-camera';

interface BarcodeEvent {
  data: string;
}

export default function App() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState<boolean>(false);
  const [barcode, setBarcode] = useState<string>('');

  const askCameraPermission = async (): Promise<void> => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    setHasPermission(status === 'granted');
  };

  useEffect(() => {
    askCameraPermission();
  }, []);

  const handleBarCodeScanned = ({ data }: BarcodeEvent) => {
    setScanned(true);
    setBarcode(data);
  };

  if (hasPermission === null) {
    return (
      <View style={styles.center}>
        <Text>Checking camera permission...</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={styles.center}>
        <Text>No access to camera</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ['ean13', 'ean8'],
        }}
      />

      <View style={styles.overlay}>
        <Text style={styles.text}>
          {barcode ? `Barcode: ${barcode}` : 'Scan a barcode (EAN)'}
        </Text>

        {scanned && (
          <View style={styles.buttonContainer}>
            <Button
              title="SCAN AGAIN"
              onPress={() => {
                setScanned(false);
                setBarcode('');
              }}
            />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlay: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    alignItems: 'center',
  },
  text: {
    backgroundColor: 'rgba(111, 13, 13, 0.7)',
    color: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '60%',
  },
});
