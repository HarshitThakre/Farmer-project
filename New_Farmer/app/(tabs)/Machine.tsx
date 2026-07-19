import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from 'expo-router';

export default function HardwarePage() {
  const navigation = useNavigation();

  // List of machinery services with images and price tags
  const machine = [
    {
      name: ' SwarajTractor ',
      image: require('./../../assets/images/tractor.jpg'),
      price: '₹ 1500/day',
    },
    {
      name: ' Cultivator ',
      image: require('./../../assets/images/cultivator.jpeg'),
      price: '₹ 500/day',
    },
    {
      name: ' Harvester',
      image: require('./../../assets/images/harvester.jpeg'),
      price: '₹ 3000/day',
    },
    {
      name: ' Plough',
      image: require('./../../assets/images/plough.jpeg'),
      price: '₹ 499/day',
    },
    {
      name: 'Join Harvesor',
      image: require('./../../assets/images/join harvestor.jpg'),
      price: '₹ 1500/day',
    },
    {
      name: 'trolley',
      image: require('./../../assets/images/trolley.jpeg'),
      price: '₹ 1000/day',
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Machinery Services</Text>
      <ScrollView>
        {machine.map((service, index) => (
          <TouchableOpacity key={index} style={styles.serviceCard}>
            <Image source={service.image} style={styles.serviceImage} />
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceName}>{service.name}</Text>
              <Text style={styles.servicePrice}>{service.price}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E1f5fe',
    padding: 10,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 15,
  },
  serviceCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 20,
    padding: 10,
    elevation: 3,
    flexDirection: 'row',
    alignItems: 'center',
  },
  serviceImage: {
    width: 100,
    height: 100,
    borderRadius: 10,
  },
  serviceInfo: {
    marginLeft: 15,
    justifyContent: 'center',
  },
  serviceName: {
    fontSize: 18,
    fontWeight: 'bold',
  }, 
  servicePrice: {
    fontSize: 16,
    color: '#388E3C',
    marginTop: 5,
  },
});
