import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const LoadingScreen = () => {
  return (
    <LinearGradient
      colors={['#0a192f', '#112240']}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.title}>Dyslexic Learning App</Text>
        <Text style={styles.subtitle}>Loading your learning galaxy...</Text>
        <ActivityIndicator 
          size="large" 
          color="#64ffda" 
          style={styles.loader}
        />
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 10,
    fontFamily: 'Arial',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#8892b0',
    marginBottom: 40,
    fontFamily: 'Arial',
    textAlign: 'center',
  },
  loader: {
    marginTop: 20,
  },
});

export default LoadingScreen;
