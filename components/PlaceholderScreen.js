import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const PlaceholderScreen = ({ title, description, navigation }) => {
  return (
    <LinearGradient
      colors={['#0a192f', '#112240']}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        
        <View style={styles.featuresContainer}>
          <Text style={styles.featuresTitle}>Coming Soon Features:</Text>
          <Text style={styles.featureItem}>• Interactive learning activities</Text>
          <Text style={styles.featureItem}>• Progress tracking</Text>
          <Text style={styles.featureItem}>• Gamified challenges</Text>
          <Text style={styles.featureItem}>• Adaptive difficulty levels</Text>
        </View>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Back to Dashboard</Text>
        </TouchableOpacity>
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
    textAlign: 'center',
    marginBottom: 20,
    fontFamily: 'Arial',
  },
  description: {
    fontSize: 18,
    color: '#8892b0',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
    fontFamily: 'Arial',
  },
  featuresContainer: {
    backgroundColor: '#112240',
    borderRadius: 16,
    padding: 24,
    marginBottom: 40,
    borderWidth: 1,
    borderColor: '#233554',
    width: '100%',
    maxWidth: 400,
  },
  featuresTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#64ffda',
    marginBottom: 16,
    textAlign: 'center',
    fontFamily: 'Arial',
  },
  featureItem: {
    fontSize: 16,
    color: '#ffffff',
    marginBottom: 8,
    fontFamily: 'Arial',
  },
  backButton: {
    backgroundColor: '#64ffda',
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  backButtonText: {
    color: '#0a192f',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'Arial',
  },
});

export default PlaceholderScreen;
