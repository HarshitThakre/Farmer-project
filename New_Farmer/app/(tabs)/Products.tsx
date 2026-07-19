import React, { useState } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';

interface Product {
  id: string;
  name: string;
  price: string;
}

export default function Products() {
  // Initial product list
  const [products, setProducts] = useState<Product[]>([
    { id: '1', name: 'Organic Wheat', price: '₹500 per quintal' },
    { id: '2', name: 'Fresh Vegetables', price: '₹300 per kg' },
    { id: '3', name: 'Fruits', price: '₹200 per kg' },
  ]);

  // States for adding a new product
  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');

  // Handle adding a new product
  const handleAddProduct = () => {
    if (productName && productPrice) {
      const newProduct: Product = {
        id: Math.random().toString(), // Generate a random ID
        name: productName,
        price: productPrice,
      };
      setProducts([...products, newProduct]);
      setProductName('');
      setProductPrice('');
    } else {
      Alert.alert('Error', 'Please fill in both name and price of the product.');
    }
  };

  // Handle removing a product
  const handleRemoveProduct = (id: string) => {
    const updatedProducts = products.filter((product) => product.id !== id);
    setProducts(updatedProducts);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Available Products</Text>

      {/* Add Product Form */}
      <View style={styles.addProductContainer}>
        <TextInput
          style={styles.input}
          placeholder="Product Name"
          value={productName}
          onChangeText={setProductName}
        />
        <TextInput
          style={styles.input}
          placeholder="Price (e.g., ₹300 per kg)"
          value={productPrice}
          onChangeText={setProductPrice}
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddProduct}>
          <Text style={styles.addButtonText}>Add Product</Text>
        </TouchableOpacity>
      </View>

      {/* Product List */}
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.productContainer}>
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productPrice}>{item.price}</Text>
            <TouchableOpacity
              style={styles.removeButton}
              onPress={() => handleRemoveProduct(item.id)}
            >
              <Text style={styles.removeButtonText}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8f8f8', // Light gray background
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333', // Darker text for better readability
  },
  addProductContainer: {
    marginBottom: 20,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    elevation: 5, // Adding shadow for elevation
  },
  input: {
    backgroundColor: '#f0f0f0', // Light input background
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  addButton: {
    backgroundColor: '#5CB85C', // Bootstrap green
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  productContainer: {
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 10,
    elevation: 3,
  },
  productName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  productPrice: {
    fontSize: 18,
    color: '#5CB85C', // Bootstrap green
    marginBottom: 10,
  },
  removeButton: {
    backgroundColor: '#FF6F61', // Coral color for remove button
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  removeButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});
