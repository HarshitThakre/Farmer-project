import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from 'expo-router';

export default function IrrigationPage() {
  const navigation = useNavigation();

  // List of fertilizers with images and price tags
  const Irrigation = [
    {
      name: 'Single phase motor',
      image: require('./../../assets/images/single motor.jpeg'), // Update with your image path
      price: '₹ 300',
    },
    {
      name: 'Triple phase motor',
      image: require('./../../assets/images/triple motor.jpeg'), // Update with your image path
      price: '₹ 500',
    },
    {
      name: 'Irrigation Pump',
      image: require('./../../assets/images/irr pump.jpeg'), // Update with your image path
      price: '₹ 200',
    },
    
    {
      name: 'Drip Emmiter',
      image: require('./../../assets/images/drip emmiter.jpg'), // Update with your image path
      price: '₹ 480',
    },
    
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Irrigation</Text>
      <ScrollView>
        {Irrigation.map((Irrigation, index) => (
          <TouchableOpacity key={index} style={styles.IrrigationCard}>
            <Image source={Irrigation.image} style={styles.IrrigationImage} />
            <View style={styles.IrrigationInfo}>
              <Text style={styles.IrrigationName}>{Irrigation.name}</Text>
              <Text style={styles.IrrigationPrice}>{Irrigation.price}</Text>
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
  IrrigationCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 20,
    padding: 10,
    elevation: 3,
    flexDirection: 'row',
    alignItems: 'center',
  },
  IrrigationImage: {
    width: 100,
    height: 100,
    borderRadius: 10,
  },
  IrrigationInfo: {
    marginLeft: 15,
    justifyContent: 'center',
  },
  IrrigationName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  IrrigationPrice: {
    fontSize: 16,
    color: '#388E3C',
    marginTop: 5,
  },
});
