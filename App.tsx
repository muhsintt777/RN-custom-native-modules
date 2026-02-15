import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';
import ToastModule from './src/Toast';

const App: React.FC = () => {
  const [message, setMessage] = React.useState<string>('');

  const handleShortToast = () => {
    ToastModule.showShort(message || 'Short Toast! 🚀');
  };

  const handleLongToast = () => {
    ToastModule.showLong(message || 'Long Toast! 🎉');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Custom Toast Module</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your message..."
        value={message}
        onChangeText={setMessage}
      />

      <TouchableOpacity style={styles.buttonShort} onPress={handleShortToast}>
        <Text style={styles.buttonText}>Show Short Toast</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.buttonLong} onPress={handleLongToast}>
        <Text style={styles.buttonText}>Show Long Toast</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#333',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
    backgroundColor: '#fff',
  },
  buttonShort: {
    backgroundColor: '#4CAF50',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonLong: {
    backgroundColor: '#2196F3',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default App;