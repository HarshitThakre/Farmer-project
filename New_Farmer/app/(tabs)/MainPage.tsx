import React, { useState, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, TextInput, Image, Animated, Dimensions } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from 'expo-router';

const { width } = Dimensions.get('window'); // Get the device width



export default function MainPage() {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setMenuOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(width)).current; // Initially, the menu is off the screen to the right

  // List of services with icons
  const services = [
    { name: 'Available Services', icon: 'store', screen: 'AvailableServices' },
    { name: 'Manage Products', icon: 'list', screen: 'Products' },
    { name: 'Upload Product Images', icon: 'upload', screen: 'UploadImages' },
    { name: 'Contact Vendors', icon: 'phone', screen: 'ContactVendors' },
    { name: 'Markets Near Me', icon: 'home', screen: 'MarketsNearMe' },
  ];

  // Dashboard services with images
  const dashboardServices = [
    { name: 'Fertilizers', image: require('./../(tabs)/fertilizer.jpg'), screen: 'Fertilizers' },
    { name: 'Machinery Rent', image: require('./../(tabs)/tractor.jpg'), screen: 'Machine' },
    { name: 'Pest Control', image: require('./../(tabs)/pest.jpg'), screen: 'PestControlServices' },
    { name: 'Irrigation Tools', image: require('./../(tabs)/irrigation.jpg'), screen: 'Irrigation' },
    
  ];

  // Toggle hamburger menu visibility
  const toggleMenu = () => {
    if (isMenuOpen) {
      // Close the menu
      Animated.timing(slideAnim, {
        toValue: width, // Move the menu out of the screen
        duration: 300,
        useNativeDriver: false,
      }).start(() => setMenuOpen(false));
    } else {
      // Open the menu
      setMenuOpen(true);
      Animated.timing(slideAnim, {
        toValue: 0, // Move the menu to be fully visible from the right
        duration: 300,
        useNativeDriver: false,
      }).start();
    }
  };

  // Filter services based on search query
  const filteredServices = services.filter(service =>
    service.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Top Navigation Bar */}
      <View style={styles.topNav}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <View style={styles.navIcons}>
          <TouchableOpacity>
            <MaterialIcons name="notifications" size={28} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.profileIcon}
            onPress={() => navigation.navigate('home')} // Navigate to Home page
          >
            <MaterialIcons name="person" size={28} color="#000" />
          </TouchableOpacity>
          {/* Hamburger menu icon */}
          <TouchableOpacity style={styles.hamburgerIcon} onPress={toggleMenu}>
            <Text style={styles.hamburgerLine}>☰</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Hamburger Menu */}
      <Animated.View style={[styles.menuContainer, { right: slideAnim }]}>
        <ScrollView>
          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Machine')}>
            <Text style={styles.menuText}>Machinery</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Fertilizers')}>
            <Text style={styles.menuText}>Fertilizers</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('PestControlServices')}>
            <Text style={styles.menuText}>Pest</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Irrigation')}>
            <Text style={styles.menuText}>Irrigation</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('HardwareServices')}>
            <Text style={styles.menuText}>Hardware</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Cart')}>
            <Text style={styles.menuText}>Cart</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('AboutUs')}>
            <Text style={styles.menuText}>About Us</Text>
          </TouchableOpacity>
        </ScrollView>
      </Animated.View>

      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={styles.scrollableContent}>
        {/* Horizontal Scrollable Photos */}
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {dashboardServices.map((service, index) => (
            <TouchableOpacity
              key={index}
              style={styles.photoCard}
              onPress={() => navigation.navigate(service.screen)} // Navigate to respective service page
            >
              <Image source={service.image} style={styles.photoCardImage} />
              <Text style={styles.photoCardText}>{service.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Feature Cards */}
        <View style={styles.gridContainer}>
          {filteredServices.map((service, index) => (
            <TouchableOpacity
              key={index}
              style={styles.card}
              onPress={() => navigation.navigate(service.screen)} // Navigate to respective service page
            >
              <MaterialIcons name={service.icon} size={40} color="#333" />
              <Text style={styles.cardText}>{service.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Navigation Bar */}
      <View style={styles.bottomNav}>
        <TouchableOpacity onPress={() => navigation.navigate('home')}>
          <MaterialIcons name="home" size={28} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Products')}>
          <MaterialIcons name="shopping-cart" size={28} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
          <MaterialIcons name="settings" size={28} color="#000" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E1f5fe',
  },
  topNav: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    elevation: 5,
    zIndex: 1000,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    paddingLeft: 15,
    marginRight: 10,
  },
  navIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileIcon: {
    marginLeft: 10,
  },
  hamburgerIcon: {
    marginLeft: 15,
  },
  hamburgerLine: {
    fontSize: 30,
    color: '#000',
  },
  menuContainer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: width / 2, // Set menu width to half of the screen width
    backgroundColor: '#fff',
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 5,
    zIndex: 1100, // Ensures the menu is above other content
  },
  menuItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  menuText: {
    fontSize: 18,
  },
  scrollableContent: {
    paddingBottom: 60,
    paddingTop: 70,
    alignItems: 'center',
    zIndex: 100, // Ensures content is behind the menu
  },
  horizontalScroll: {
    marginBottom: 20,
  },
  photoCard: {
    width: 120,
    height: 150,
    backgroundColor: '#fff',
    borderRadius: 10,
    marginHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  photoCardImage: {
    width: '100%',
    height: '70%',
    borderRadius: 10,
  },
  photoCardText: {
    marginTop: 5,
    fontWeight: 'bold',
    fontSize: 14,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    marginHorizontal: 10,
  },
  card: {
    width: '85%',
    height: 150,
    backgroundColor: '#FFF8E1',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    margin: 10,
    elevation: 3,
  },
  cardText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginTop: 5,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    elevation: 5,
  },
});