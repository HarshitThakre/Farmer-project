import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ImageBackground, StyleSheet, Animated, Easing, Keyboard, TouchableWithoutFeedback } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons'; // Ensure you have this package installed
import { useNavigation } from 'expo-router';

export default function Login() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [otpVisible, setOtpVisible] = useState(false); // State to control OTP input visibility

  // Animation for the heading
  const animatedValue = useRef(new Animated.Value(0)).current;

  // Get navigation instance
  const navigation = useNavigation();

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 2000,
      easing: Easing.ease,
      useNativeDriver: true,
    }).start();
  }, []); // Empty dependency array ensures the animation runs only once on mount

  const headingTranslateY = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [50, 0], // Move from below to original position
  });

  // Restrict phone number input to 10 digits
  const handlePhoneNumberChange = (text: string) => {
    const cleanedText = text.replace(/[^0-9]/g, ''); // Allow only digits
    setPhoneNumber(cleanedText.slice(0, 10)); // Limit to 10 digits
  };

  const handleGetOtp = () => {
    // Simulate OTP request (you can integrate your actual OTP API here)
    // For demo purposes, we'll simply make the OTP input visible
    if (phoneNumber.length === 10) {
      setOtpVisible(true);
      console.log("OTP sent to", phoneNumber);
    } else {
      alert("Please enter a valid 10-digit phone number.");
    }
  };

  const handleSubmit = () => {
    // Validate OTP (you can replace this with actual validation logic)
    if (otp) {
      // Navigate to the home page upon submitting
      navigation.navigate('home'); // Ensure this matches the route name in your Stack
    } else {
      alert("Please enter the OTP.");
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <ImageBackground
        source={{ uri: 'https://media.istockphoto.com/id/1280715716/photo/germany-stuttgart-magical-orange-sunset-sky-above-ripe-grain-field-nature-landscape-in-summer.jpg?s=612x612&w=0&k=20&c=TukToGq-LkmpxvEXEomC3d11prf_hDRSwA7pYsLYG50=' }}
        style={styles.backgroundImage}
        resizeMode="contain"
      >
        <View style={styles.overlay}>
          {/* Animated Heading */}
          <Animated.View style={{ transform: [{ translateY: headingTranslateY }] }}>
            <Text style={styles.heading}>Sign in</Text>
          </Animated.View>

          {/* Phone number input */}
          <View style={styles.inputContainer}>
            <MaterialIcons name="phone-android" size={24} color="#555" />
            <TextInput
              style={styles.input}
              placeholder="Enter your phone number"
              keyboardType="phone-pad"
              value={phoneNumber}
              onChangeText={handlePhoneNumberChange}
              maxLength={10} // Limit input length to 10 characters
            />
          </View>

          {/* Get OTP Button */}
          <TouchableOpacity style={styles.getOtpButton} onPress={handleGetOtp}>
            <Text style={styles.getOtpButtonText}>Get OTP</Text>
          </TouchableOpacity>

          {/* Conditional rendering for OTP input and Submit button */}
          {otpVisible && (
            <>
              {/* OTP input */}
              <View style={styles.inputContainer}>
                <MaterialIcons name="lock" size={24} color="#555" />
                <TextInput
                  style={styles.input}
                  placeholder="Enter OTP"
                  keyboardType="default" // Allows both numbers and alphabets
                  value={otp}
                  onChangeText={setOtp}
                />
              </View>

              {/* Submit Button */}
              <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                <Text style={styles.buttonText}>Submit</Text>
              </TouchableOpacity>
            </>
          )}

          <Text style={styles.footerText}>By continuing, you agree to our Terms of Service.</Text>
        </View>
      </ImageBackground>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%', // Reduce the background image height
  },
  overlay: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)', // Lighter overlay for better readability
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    elevation: 5, // Add shadow effect
    width: '90%', // Set a relative width
    maxWidth: 400, // Limit the maximum width
  },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#4CAF50',
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 20,
    width: '100%',
    height: 50,
    shadowColor: '#000', // Add shadow to inputs
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingLeft: 10,
  },
  getOtpButton: {
    marginBottom: 20,
    alignSelf: 'flex-start', // Align to the left
    backgroundColor: 'transparent', // Transparent background
  },
  getOtpButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
  button: {
    width: '100%',
    height: 50,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  footerText: {
    marginTop: 20,
    color: '#777',
    textAlign: 'center',
    fontSize: 14,
  },
});
