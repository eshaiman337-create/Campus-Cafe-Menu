import React, { useState } from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

import MenuCard from '../components/MenuCard';

const menuItems = [ 
  {
    id: '1',
    name: 'Chicken Burger',
    price: 250,
    details: 'Fresh chicken burger with cheese',
  },
  {
    id: '2',
    name: 'Beef Burger',
    price: 350,
    details: 'Crispy zinger with special sauce',
  },
  {
    id: '3',
    name: 'French Fries',
    price: 150,
    details: 'Crispy golden fries',
  },
  {
    id: '4',
    name: ' sandwich',
    price: 500,
    details: 'Delicious cheese sandwich',
  },
  {
    id: '5',
    name: 'FreshLime',
    price: 100,
  },
 ];

export default function HomeScreen() {
  const [orderCount, setOrderCount] = useState(0);
  const [total, setTotal] = useState(0);

  const handleAddToOrder = (price: number) => {
    setOrderCount(previous => previous + 1);
    setTotal(previous => previous + price);
  };

  const handleClearOrder = () => {
    setOrderCount(0);
    setTotal(0);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>
        Campus Cafe
      </Text>

      <Text style={styles.subtitle}>
        Fresh Food, Fresh Taste!
      </Text>

      <Text style={styles.menuHeading}>
        Our Menu
      </Text>

      <Text style={styles.count}>
        {menuItems.length} items on the menu
      </Text>

      <FlatList
        data={menuItems}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAddToOrder(item.price)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No items on menu
          </Text>
        }
      />

      <View style={styles.orderBox}>
        <Text style={styles.orderHeading}>
          Your Order
        </Text>

        <Text style={styles.orderText}>
          Items: {orderCount}
        </Text>

        <Text style={styles.total}>
          Total: Rs. {total}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={handleClearOrder}
        >
          <Text style={styles.buttonText}>
            Clear Order
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8EE',
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#9A3412',
    marginTop: 15,
  },

  subtitle: {
    textAlign: 'center',
    color: '#777777',
    marginBottom: 15,
  },

  menuHeading: {
    fontSize: 23,
    fontWeight: 'bold',
    marginHorizontal: 15,
  },

  count: {
    marginHorizontal: 15,
    marginVertical: 7,
    color: '#666666',
  },

  empty: {
    textAlign: 'center',
    marginTop: 30,
    fontSize: 17,
  },

  orderBox: {
    backgroundColor: 'white',
    padding: 15,
    borderTopWidth: 1,
    borderColor: '#dddddd',
  },

  orderHeading: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  orderText: {
    fontSize: 16,
    marginTop: 5,
  },

  total: {
    fontSize: 19,
    fontWeight: 'bold',
    color: 'green',
    marginTop: 5,
  },

  button: {
    backgroundColor: '#B91C1C',
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});