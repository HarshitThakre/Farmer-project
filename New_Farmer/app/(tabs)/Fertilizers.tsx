import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from 'expo-router';

export default function FertilizersPage() {
  const navigation = useNavigation();

  // List of fertilizers with images and price tags
  const fertilizers = [
    {
      name: 'Nitrate',
      image: require('./../../assets/images/nitrate.jpeg'), // Update with your image path
      price: '₹ 300/1kg',
    },
    {
      name: 'rock phosphate',
      image: require('./../../assets/images/rock phosphate.jpg'), // Update with your image path
      price: '₹ 500/1kg',
    },
    {
      name: 'pottasium nitrate',
      image: require('./../../assets/images/pottasium nitrate.jpeg'), // Update with your image path
      price: '₹ 200/1kg',
    },
    {
      name: 'Phosphorus',
      image: require('./../../assets/images/phosphorous.jpeg'), // Update with your image path
      price: '₹ 600/10kg',
    },
    {
      name: 'calcium nitrate',
      image: require('./../../assets/images/calcium nitrate.jpeg'), // Update with your image path
      price: '₹ 480/1kg',
    },
    
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>Fertilizers</Text>
      <ScrollView>
        {fertilizers.map((fertilizer, index) => (
          <TouchableOpacity key={index} style={styles.fertilizerCard}>
            <Image source={fertilizer.image} style={styles.fertilizerImage} />
            <View style={styles.fertilizerInfo}>
              <Text style={styles.fertilizerName}>{fertilizer.name}</Text>
              <Text style={styles.fertilizerPrice}>{fertilizer.price}</Text>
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
  fertilizerCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 20,
    padding: 10,
    elevation: 3,
    flexDirection: 'row',
    alignItems: 'center',
  },
  fertilizerImage: {
    width: 100,
    height: 100,
    borderRadius: 10,
  },
  fertilizerInfo: {
    marginLeft: 15,
    justifyContent: 'center',
  },
  fertilizerName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  fertilizerPrice: {
    fontSize: 16,
    color: '#388E3C',
    marginTop: 5,
  },
});
