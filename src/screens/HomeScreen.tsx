import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation();

  const navigateToBluetoothTest = () => {
    navigation.navigate('BluetoothTest');
  };

  const showAbout = () => {
    Alert.alert(
      'About Beaver Wallet',
      'A decentralized P2P cryptocurrency wallet with Bluetooth transfer capabilities for BEAVER and testBEAVER tokens.',
      [{ text: 'OK' }]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🐾 Beaver Wallet</Text>
        <Text style={styles.subtitle}>P2P Cryptocurrency Transfer</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.featureCard}>
          <Text style={styles.featureTitle}>💎 BEAVER Token</Text>
          <Text style={styles.featureDescription}>
            Send and receive BEAVER tokens via Bluetooth P2P transfer
          </Text>
        </View>

        <View style={styles.featureCard}>
          <Text style={styles.featureTitle}>🧪 testBEAVER Token</Text>
          <Text style={styles.featureDescription}>
            Test network token for development and testing
          </Text>
        </View>

        <View style={styles.featureCard}>
          <Text style={styles.featureTitle}>🔗 Bluetooth P2P</Text>
          <Text style={styles.featureDescription}>
            Offline money transfer without internet connection
          </Text>
        </View>

        <View style={styles.featureCard}>
          <Text style={styles.featureTitle}>🔒 Secure</Text>
          <Text style={styles.featureDescription}>
            End-to-end encryption and secure key management
          </Text>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={navigateToBluetoothTest}
        >
          <Text style={styles.primaryButtonText}>🧪 Test Bluetooth P2P</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={showAbout}
        >
          <Text style={styles.secondaryButtonText}>ℹ️ About</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Version 1.0.0 • Secure • Decentralized
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: '#2E7D32',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#e8f5e8',
    textAlign: 'center',
  },
  content: {
    padding: 20,
  },
  featureCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 8,
  },
  featureDescription: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
  },
  buttonContainer: {
    padding: 20,
  },
  primaryButton: {
    backgroundColor: '#2E7D32',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#2E7D32',
  },
  secondaryButtonText: {
    color: '#2E7D32',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#999999',
    textAlign: 'center',
  },
});
