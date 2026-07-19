import React, { useEffect } from "react";
import { View, Text, StyleSheet, Animated, ImageBackground } from "react-native";
import { useNavigation } from "expo-router";

const Opening = () => {
  const navigation = useNavigation();
  const opacity = new Animated.Value(0);
  const translateY = new Animated.Value(50);

  useEffect(() => {
    // Animate text and image on screen load
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 1500,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      navigation.navigate('Login'); // Redirect to Login screen after 3 seconds
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <ImageBackground
      source={require('./../(tabs)/Farm4.jpg')} // Path to your uploaded image
      style={styles.backgroundImage}
      blurRadius={5} // Apply blur effect
    >
      <View style={styles.container}>
        <Animated.View style={{ opacity, transform: [{ translateY }] }}>
          <Text style={styles.welcomeText}>Farm India!</Text>
        </Animated.View>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 48,
    color: '#fff', // White text color for visibility
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default Opening;
