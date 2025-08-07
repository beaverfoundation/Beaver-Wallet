import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
  TextInput,
  Switch,
} from 'react-native';
import { ethers } from 'ethers';
import { BluetoothP2PService, DeviceInfo, TransactionRequest } from '../services/BluetoothP2PService';

interface BluetoothTransactionTestProps {
  onTransactionComplete?: (result: any) => void;
}

export const BluetoothTransactionTest: React.FC<BluetoothTransactionTestProps> = ({
  onTransactionComplete,
}) => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [discoveredDevices, setDiscoveredDevices] = useState<DeviceInfo[]>([]);
  const [connectedDevices, setConnectedDevices] = useState<DeviceInfo[]>([]);
  const [selectedDevice, setSelectedDevice] = useState<DeviceInfo | null>(null);
  const [transactionAmount, setTransactionAmount] = useState('10');
  const [tokenType, setTokenType] = useState<'BEAVER' | 'testBEAVER'>('testBEAVER');
  const [isProcessing, setIsProcessing] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [privateKey, setPrivateKey] = useState('');

  const bluetoothServiceRef = useRef<BluetoothP2PService | null>(null);

  useEffect(() => {
    initializeBluetoothService();
    return () => {
      cleanupBluetoothService();
    };
  }, []);

  const initializeBluetoothService = async () => {
    try {
      addLog('Initializing Bluetooth P2P Service...');
      
      // Generate a test private key if not provided
      const testPrivateKey = privateKey || ethers.Wallet.createRandom().privateKey;
      setPrivateKey(testPrivateKey);
      
      bluetoothServiceRef.current = new BluetoothP2PService(testPrivateKey);
      
      // Set up event listeners
      bluetoothServiceRef.current.on('initialized', () => {
        addLog('✅ Bluetooth P2P Service initialized successfully');
        setIsInitialized(true);
      });

      bluetoothServiceRef.current.on('discoveryStarted', () => {
        addLog('🔍 Device discovery started');
        setIsScanning(true);
      });

      bluetoothServiceRef.current.on('discoveryStopped', () => {
        addLog('⏹️ Device discovery stopped');
        setIsScanning(false);
      });

      bluetoothServiceRef.current.on('deviceDiscovered', (device: DeviceInfo) => {
        addLog(`📱 Discovered device: ${device.name} (${device.id})`);
        setDiscoveredDevices(prev => {
          const existing = prev.find(d => d.id === device.id);
          if (existing) {
            return prev.map(d => d.id === device.id ? { ...d, ...device } : d);
          }
          return [...prev, device];
        });
      });

      bluetoothServiceRef.current.on('deviceConnected', (device: DeviceInfo) => {
        addLog(`🔗 Connected to device: ${device.name}`);
        setConnectedDevices(prev => {
          const existing = prev.find(d => d.id === device.id);
          if (existing) {
            return prev.map(d => d.id === device.id ? { ...d, ...device } : d);
          }
          return [...prev, device];
        });
      });

      bluetoothServiceRef.current.on('deviceDisconnected', (deviceId: string) => {
        addLog(`❌ Disconnected from device: ${deviceId}`);
        setConnectedDevices(prev => prev.filter(d => d.id !== deviceId));
        if (selectedDevice?.id === deviceId) {
          setSelectedDevice(null);
        }
      });

      bluetoothServiceRef.current.on('transactionSent', (data: any) => {
        addLog(`✅ Transaction sent successfully to ${data.deviceId}`);
        addLog(`   Response: ${JSON.stringify(data.response)}`);
        setIsProcessing(false);
        onTransactionComplete?.(data);
      });

      bluetoothServiceRef.current.on('transactionError', (data: any) => {
        addLog(`❌ Transaction failed: ${data.error.message}`);
        setIsProcessing(false);
        Alert.alert('Transaction Error', data.error.message);
      });

      bluetoothServiceRef.current.on('transactionReceived', (message: any) => {
        addLog(`📥 Received transaction request: ${JSON.stringify(message)}`);
        // In a real app, this would trigger the transaction processing UI
      });

      bluetoothServiceRef.current.on('discoveryError', (error: any) => {
        addLog(`❌ Discovery error: ${error.message}`);
        setIsScanning(false);
      });

      bluetoothServiceRef.current.on('connectionError', (data: any) => {
        addLog(`❌ Connection error: ${data.error.message}`);
      });

      // Initialize the service
      await bluetoothServiceRef.current.initialize();
      
    } catch (error) {
      addLog(`❌ Failed to initialize Bluetooth service: ${error.message}`);
      Alert.alert('Initialization Error', error.message);
    }
  };

  const cleanupBluetoothService = async () => {
    if (bluetoothServiceRef.current) {
      try {
        await bluetoothServiceRef.current.destroy();
        addLog('🧹 Bluetooth service cleaned up');
      } catch (error) {
        addLog(`❌ Cleanup error: ${error.message}`);
      }
    }
  };

  const startDiscovery = async () => {
    if (!bluetoothServiceRef.current) {
      Alert.alert('Error', 'Bluetooth service not initialized');
      return;
    }

    try {
      setDiscoveredDevices([]);
      await bluetoothServiceRef.current.startDiscovery();
    } catch (error) {
      addLog(`❌ Failed to start discovery: ${error.message}`);
      Alert.alert('Discovery Error', error.message);
    }
  };

  const stopDiscovery = async () => {
    if (!bluetoothServiceRef.current) return;

    try {
      await bluetoothServiceRef.current.stopDiscovery();
    } catch (error) {
      addLog(`❌ Failed to stop discovery: ${error.message}`);
    }
  };

  const connectToDevice = async (device: DeviceInfo) => {
    if (!bluetoothServiceRef.current) return;

    try {
      addLog(`🔗 Connecting to ${device.name}...`);
      const success = await bluetoothServiceRef.current.connectToDevice(device.id);
      
      if (success) {
        setSelectedDevice(device);
        Alert.alert('Success', `Connected to ${device.name}`);
      } else {
        Alert.alert('Connection Failed', `Failed to connect to ${device.name}`);
      }
    } catch (error) {
      addLog(`❌ Connection failed: ${error.message}`);
      Alert.alert('Connection Error', error.message);
    }
  };

  const disconnectFromDevice = async (deviceId: string) => {
    if (!bluetoothServiceRef.current) return;

    try {
      await bluetoothServiceRef.current.disconnectFromDevice(deviceId);
      if (selectedDevice?.id === deviceId) {
        setSelectedDevice(null);
      }
    } catch (error) {
      addLog(`❌ Disconnect failed: ${error.message}`);
    }
  };

  const sendTestTransaction = async () => {
    if (!bluetoothServiceRef.current || !selectedDevice) {
      Alert.alert('Error', 'Please select a connected device first');
      return;
    }

    if (!transactionAmount || parseFloat(transactionAmount) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }

    try {
      setIsProcessing(true);
      addLog(`💰 Sending ${transactionAmount} ${tokenType} to ${selectedDevice.name}...`);

      const wallet = new ethers.Wallet(privateKey);
      const transaction: TransactionRequest = {
        fromAddress: wallet.address,
        toAddress: selectedDevice.publicKey || '0x0000000000000000000000000000000000000000',
        amount: ethers.utils.parseEther(transactionAmount).toString(),
        tokenType,
        nonce: Date.now(),
        gasPrice: ethers.utils.parseUnits('20', 'gwei').toString(),
        gasLimit: 21000,
      };

      const response = await bluetoothServiceRef.current.sendTransaction(
        selectedDevice.id,
        transaction
      );

      addLog(`✅ Transaction completed: ${JSON.stringify(response)}`);
      
    } catch (error) {
      addLog(`❌ Transaction failed: ${error.message}`);
      Alert.alert('Transaction Error', error.message);
      setIsProcessing(false);
    }
  };

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    const logEntry = `[${timestamp}] ${message}`;
    setLogs(prev => [...prev.slice(-49), logEntry]); // Keep last 50 logs
  };

  const clearLogs = () => {
    setLogs([]);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>🐾 Beaver Wallet - Bluetooth P2P Test</Text>
      
      {/* Status Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Status</Text>
        <View style={styles.statusRow}>
          <Text style={styles.statusLabel}>Bluetooth Service:</Text>
          <Text style={[styles.statusValue, { color: isInitialized ? '#4CAF50' : '#F44336' }]}>
            {isInitialized ? '✅ Initialized' : '❌ Not Initialized'}
          </Text>
        </View>
        <View style={styles.statusRow}>
          <Text style={styles.statusLabel}>Discovery:</Text>
          <Text style={[styles.statusValue, { color: isScanning ? '#2196F3' : '#757575' }]}>
            {isScanning ? '🔍 Scanning...' : '⏹️ Stopped'}
          </Text>
        </View>
        <View style={styles.statusRow}>
          <Text style={styles.statusLabel}>Connected Devices:</Text>
          <Text style={styles.statusValue}>{connectedDevices.length}</Text>
        </View>
      </View>

      {/* Discovery Controls */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Device Discovery</Text>
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[styles.button, styles.primaryButton]}
            onPress={startDiscovery}
            disabled={!isInitialized || isScanning}
          >
            <Text style={styles.buttonText}>Start Discovery</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.secondaryButton]}
            onPress={stopDiscovery}
            disabled={!isScanning}
          >
            <Text style={styles.buttonText}>Stop Discovery</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Discovered Devices */}
      {discoveredDevices.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Discovered Devices ({discoveredDevices.length})</Text>
          {discoveredDevices.map((device) => (
            <View key={device.id} style={styles.deviceItem}>
              <View style={styles.deviceInfo}>
                <Text style={styles.deviceName}>{device.name}</Text>
                <Text style={styles.deviceId}>{device.id}</Text>
                <Text style={styles.deviceStatus}>
                  {device.isConnected ? '🔗 Connected' : '📱 Available'}
                </Text>
              </View>
              <View style={styles.deviceActions}>
                {device.isConnected ? (
                  <TouchableOpacity
                    style={[styles.button, styles.dangerButton]}
                    onPress={() => disconnectFromDevice(device.id)}
                  >
                    <Text style={styles.buttonText}>Disconnect</Text>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    style={[styles.button, styles.primaryButton]}
                    onPress={() => connectToDevice(device)}
                  >
                    <Text style={styles.buttonText}>Connect</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ))}
        </View>
      )}

      {/* Transaction Section */}
      {selectedDevice && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Send Transaction</Text>
          <Text style={styles.selectedDevice}>To: {selectedDevice.name}</Text>
          
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Amount:</Text>
            <TextInput
              style={styles.input}
              value={transactionAmount}
              onChangeText={setTransactionAmount}
              placeholder="Enter amount"
              keyboardType="numeric"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Token Type:</Text>
            <View style={styles.switchContainer}>
              <Text style={styles.switchLabel}>BEAVER</Text>
              <Switch
                value={tokenType === 'testBEAVER'}
                onValueChange={(value) => setTokenType(value ? 'testBEAVER' : 'BEAVER')}
              />
              <Text style={styles.switchLabel}>testBEAVER</Text>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.button, styles.successButton, isProcessing && styles.disabledButton]}
            onPress={sendTestTransaction}
            disabled={isProcessing}
          >
            {isProcessing ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Send Transaction</Text>
            )}
          </TouchableOpacity>
        </View>
      )}

      {/* Logs Section */}
      <View style={styles.section}>
        <View style={styles.logsHeader}>
          <Text style={styles.sectionTitle}>Activity Logs</Text>
          <TouchableOpacity style={styles.clearButton} onPress={clearLogs}>
            <Text style={styles.clearButtonText}>Clear</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.logsContainer}>
          {logs.map((log, index) => (
            <Text key={index} style={styles.logEntry}>
              {log}
            </Text>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusLabel: {
    fontSize: 14,
    color: '#666',
  },
  statusValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 6,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  primaryButton: {
    backgroundColor: '#2196F3',
  },
  secondaryButton: {
    backgroundColor: '#757575',
  },
  successButton: {
    backgroundColor: '#4CAF50',
  },
  dangerButton: {
    backgroundColor: '#F44336',
  },
  disabledButton: {
    backgroundColor: '#BDBDBD',
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  deviceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  deviceInfo: {
    flex: 1,
  },
  deviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  deviceId: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  deviceStatus: {
    fontSize: 12,
    color: '#2196F3',
    marginTop: 2,
  },
  deviceActions: {
    marginLeft: 12,
  },
  selectedDevice: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4CAF50',
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  switchLabel: {
    fontSize: 14,
    color: '#666',
  },
  logsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  clearButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
  },
  clearButtonText: {
    fontSize: 12,
    color: '#666',
  },
  logsContainer: {
    backgroundColor: '#f8f8f8',
    borderRadius: 6,
    padding: 12,
    maxHeight: 200,
  },
  logEntry: {
    fontSize: 11,
    color: '#333',
    fontFamily: 'monospace',
    marginBottom: 2,
  },
});
