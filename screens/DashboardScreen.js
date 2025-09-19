import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Animated,
  Platform
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const DashboardScreen = ({ navigation }) => {
  // Prefer smaller sizes on web to avoid title overlap; keep mobile as-is
  const isWeb = Platform.OS === 'web';
  const containerHeight = isWeb
    ? Math.min(height * 0.55, 420)
    : Math.min(height * 0.7, 500);

  const planetSize = isWeb
    ? Math.min(width * 0.075, Math.max(width * 0.06, 48))
    : Math.min(width * 0.12, Math.max(width * 0.08, 60));

  const orbitRadius = isWeb
    ? Math.min(width * 0.24, Math.max(width * 0.18, 120))
    : Math.min(width * 0.35, Math.max(width * 0.25, 150));

  // Push the solar system a bit lower on web so it doesn't collide with header
  const centerYOffset = isWeb ? Math.min(containerHeight * 0.15, 70) : -Math.min(containerHeight * 0.1, 60);
  const sunSize = isWeb
    ? Math.min(width * 0.08, Math.max(width * 0.06, 48))
    : Math.min(width * 0.1, Math.max(width * 0.08, 60));
  
  const planets = [
    { id: 1, name: 'Alphabets', color1: '#E8F4FD', color2: '#B8E6FF', size: planetSize, orbit: orbitRadius, angle: 0 },
    { id: 2, name: 'Poems', color1: '#FFF8E1', color2: '#FFE082', size: planetSize, orbit: orbitRadius, angle: 60 },
    { id: 3, name: 'Colors', color1: '#E3F2FD', color2: '#90CAF9', size: planetSize, orbit: orbitRadius, angle: 120 },
    { id: 4, name: 'Numbers', color1: '#FFEBEE', color2: '#FFCDD2', size: planetSize, orbit: orbitRadius, angle: 180 },
    { id: 5, name: 'Words', color1: '#F3E5F5', color2: '#CE93D8', size: planetSize, orbit: orbitRadius, angle: 240 },
    { id: 6, name: 'Quiz', color1: '#E8F5E8', color2: '#C8E6C9', size: planetSize, orbit: orbitRadius, angle: 300 }
  ];

  // Create animated values for stars
  const starAnimations = useRef([]);
  const twinkleAnimations = useRef([]);

  // Generate random star positions
  const generateStars = () => {
    const stars = [];
    for (let i = 0; i < 200; i++) { // Increased to 200 stars
      stars.push({
        id: i,
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 4 + 1, // Size between 1-5
        opacity: Math.random() * 0.8 + 0.2, // Opacity between 0.2-1
        twinkleDelay: Math.random() * 2000, // Random twinkle delay
      });
    }
    return stars;
  };

  const stars = generateStars();

  // Initialize animations
  useEffect(() => {
    stars.forEach((star, index) => {
      starAnimations.current[index] = new Animated.Value(star.opacity);
      twinkleAnimations.current[index] = new Animated.Value(1);
    });

    // Start twinkling animation
    const startTwinkling = () => {
      stars.forEach((star, index) => {
        setTimeout(() => {
          Animated.loop(
            Animated.sequence([
              Animated.timing(twinkleAnimations.current[index], {
                toValue: 0.3,
                duration: 1000 + Math.random() * 1000,
                useNativeDriver: true,
              }),
              Animated.timing(twinkleAnimations.current[index], {
                toValue: 1,
                duration: 1000 + Math.random() * 1000,
                useNativeDriver: true,
              }),
            ])
          ).start();
        }, star.twinkleDelay);
      });
    };

    startTwinkling();
  }, []);

  const handlePlanetPress = (planetId) => {
    console.log('Planet pressed:', planetId);
    if (planetId === 3) {
      navigation.navigate('ColorsScreen');
      return;
    }
    navigation.navigate(`Planet${planetId}Screen`);
  };

  const renderStar = (star, index) => {
    return (
      <Animated.View
        key={star.id}
        style={[
          styles.star,
          {
            left: star.x,
            top: star.y,
            width: star.size,
            height: star.size,
            opacity: twinkleAnimations.current[index] || star.opacity,
            transform: [
              {
                scale: twinkleAnimations.current[index] || 1,
              },
            ],
          },
        ]}
      />
    );
  };

  const renderPlanet = (planet) => {
    const centerX = width / 2;
    const centerY = containerHeight / 2 + centerYOffset;
    
    const x = centerX + planet.orbit * Math.cos((planet.angle * Math.PI) / 180) - planet.size / 2;
    const y = centerY + planet.orbit * Math.sin((planet.angle * Math.PI) / 180) - planet.size / 2;

    return (
      <TouchableOpacity
        key={planet.id}
        style={[
          styles.planet,
          {
            left: x,
            top: y,
            width: planet.size,
            height: planet.size,
            borderRadius: planet.size / 2,
          }
        ]}
        onPress={() => {
          console.log('Planet touched:', planet.name);
          handlePlanetPress(planet.id);
        }}
        activeOpacity={0.5}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <LinearGradient
          colors={[planet.color1, planet.color2]}
          style={styles.planetGradient}
        >
        <Text style={[styles.planetText, { 
          fontSize: Math.min(width * 0.025, Math.max(width * 0.02, 12)), 
          fontWeight: 'bold' 
        }]}>
          {planet.name}
        </Text>
        </LinearGradient>
      </TouchableOpacity>
    );
  };

  const renderOrbit = (radius) => {
    const centerX = width / 2;
    const centerY = containerHeight / 2 + centerYOffset;
    
    return (
      <View
        key={radius}
        style={[
          styles.orbit,
          {
            left: centerX - radius,
            top: centerY - radius,
            width: radius * 2,
            height: radius * 2,
            borderRadius: radius,
          }
        ]}
      />
    );
  };

  return (
    <LinearGradient
      colors={['#1a237e', '#283593', '#3949ab', '#5c6bc0']}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer} scrollEnabled>
        <View style={styles.header}>
          <Text style={styles.title}>Welcome to Your Learning Galaxy!</Text>
          <Text style={styles.subtitle}>Choose a learning module to begin your adventure</Text>
        </View>

        <View style={[styles.solarSystemContainer, { height: containerHeight }]}>
          {/* Render background stars */}
          <View style={styles.starsContainer}>
            {stars.map((star, index) => renderStar(star, index))}
          </View>
          
          {/* Render single orbit circle */}
          {renderOrbit(orbitRadius)}
          
          {/* Render planets */}
          {planets.map(planet => renderPlanet(planet))}
          
          {/* Central sun */}
          <View style={[styles.sun, { 
            left: width / 2 - sunSize / 2, 
            top: containerHeight / 2 + centerYOffset - sunSize / 2,
            width: sunSize,
            height: sunSize,
            borderRadius: sunSize / 2
          }]}>
            <Text style={styles.sunText}>☀️</Text>
          </View>
        </View>

        <View style={styles.instructions}>
          <Text style={styles.instructionText}>
            Tap on any learning module to explore different activities!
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
    marginTop: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 10,
    fontFamily: 'Arial',
    letterSpacing: 1,
    lineHeight: 44,
  },
  subtitle: {
    fontSize: 18,
    color: '#e8eaf6',
    textAlign: 'center',
    fontFamily: 'Arial',
    letterSpacing: 0.5,
    lineHeight: 24,
  },
  solarSystemContainer: {
    height: Math.min(height * 0.7, 500),
    position: 'relative',
    marginVertical: 20,
  },
  orbit: {
    position: 'absolute',
    borderWidth: 1,
    borderColor: '#233554',
    backgroundColor: 'transparent',
  },
  planet: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#ffffff',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 12,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    zIndex: 10,
  },
  planetGradient: {
    width: '100%',
    height: '100%',
    borderRadius: Math.min(width * 0.075, 40),
    justifyContent: 'center',
    alignItems: 'center',
  },
  planetText: {
    color: '#2c3e50',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    fontFamily: 'Arial',
    textShadowColor: '#ffffff',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
    letterSpacing: 0.5,
  },
  sun: {
    position: 'absolute',
    width: Math.min(width * 0.1, Math.max(width * 0.08, 60)),
    height: Math.min(width * 0.1, Math.max(width * 0.08, 60)),
    borderRadius: Math.min(width * 0.05, Math.max(width * 0.04, 30)),
    backgroundColor: '#ffd700',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#ffd700',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.8,
    shadowRadius: 20,
    elevation: 20,
    zIndex: 5,
  },
  sunText: {
    fontSize: Math.min(width * 0.08, Math.max(width * 0.06, 30)),
  },
  instructions: {
    alignItems: 'center',
    marginTop: 20,
    paddingHorizontal: 20,
  },
  instructionText: {
    color: '#e8eaf6',
    fontSize: 18,
    textAlign: 'center',
    fontFamily: 'Arial',
    lineHeight: 26,
    letterSpacing: 0.3,
  },
  starsContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },
  star: {
    position: 'absolute',
    backgroundColor: '#ffffff',
    borderRadius: 50,
    shadowColor: '#ffffff',
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 5,
  },
});

export default DashboardScreen;
