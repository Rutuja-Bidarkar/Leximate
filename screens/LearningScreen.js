import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const LearningScreen = ({ navigation }) => {
  const learningModules = [
    {
      id: 1,
      title: 'Phonics Fun',
      description: 'Learn letter sounds and pronunciation',
      color: '#ff6b6b',
      icon: '🔤',
      screen: 'PhonicsFunScreen'
    },
    {
      id: 2,
      title: 'Reading Quest',
      description: 'Improve reading comprehension skills',
      color: '#4ecdc4',
      icon: '📚',
      screen: 'ReadingQuestScreen'
    },
    {
      id: 3,
      title: 'Spelling Galaxy',
      description: 'Master spelling through interactive games',
      color: '#45b7d1',
      icon: '✨',
      screen: 'SpellingGalaxyScreen'
    },
    {
      id: 4,
      title: 'Memory Mission',
      description: 'Enhance memory and concentration',
      color: '#96ceb4',
      icon: '🧠',
      screen: 'MemoryMissionScreen'
    }
  ];

  const handleModulePress = (module) => {
    navigation.navigate(module.screen);
  };

  const renderModule = (module) => (
    <TouchableOpacity
      key={module.id}
      style={[styles.moduleCard, { backgroundColor: module.color }]}
      onPress={() => handleModulePress(module)}
      activeOpacity={0.8}
    >
      <View style={styles.moduleIcon}>
        <Text style={styles.moduleIconText}>{module.icon}</Text>
      </View>
      <View style={styles.moduleContent}>
        <Text style={styles.moduleTitle}>{module.title}</Text>
        <Text style={styles.moduleDescription}>{module.description}</Text>
      </View>
      <View style={styles.moduleArrow}>
        <Text style={styles.moduleArrowText}>→</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <LinearGradient
      colors={['#0a192f', '#112240']}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>Learning Hub</Text>
          <Text style={styles.subtitle}>Choose your learning adventure</Text>
        </View>

        <View style={styles.modulesContainer}>
          {learningModules.map(module => renderModule(module))}
        </View>

        <View style={styles.encouragementContainer}>
          <Text style={styles.encouragementText}>
            🌟 Every step in your learning journey is a victory! 🌟
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 10,
    fontFamily: 'Arial',
  },
  subtitle: {
    fontSize: 16,
    color: '#8892b0',
    textAlign: 'center',
    fontFamily: 'Arial',
  },
  modulesContainer: {
    marginBottom: 30,
  },
  moduleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    marginBottom: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  moduleIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  moduleIconText: {
    fontSize: 28,
  },
  moduleContent: {
    flex: 1,
  },
  moduleTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
    fontFamily: 'Arial',
  },
  moduleDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    fontFamily: 'Arial',
    lineHeight: 20,
  },
  moduleArrow: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  moduleArrowText: {
    fontSize: 18,
    color: '#ffffff',
    fontWeight: 'bold',
    fontFamily: 'Arial',
  },
  encouragementContainer: {
    backgroundColor: '#112240',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#233554',
  },
  encouragementText: {
    fontSize: 16,
    color: '#64ffda',
    textAlign: 'center',
    fontFamily: 'Arial',
    lineHeight: 24,
  },
});

export default LearningScreen;
