import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from 'react-native';

type MenuCardProps = {
  name: string;
  price: number;
  details?: string;
  onPress: () => void;
};

export default function MenuCard({
  name,
  price,
  details,
  onPress,
}: MenuCardProps) {
  return (
    <Pressable onPress={onPress}>
      <View style={styles.card}>
        <Text style={styles.name}>{name}</Text>

        <Text style={styles.price}>
          Rs. {price}
        </Text>

        <Text style={styles.details}>
          {details || 'No details yet'}
        </Text>

        <Text style={styles.add}>
          + Add to Order
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 16,
    marginHorizontal: 15,
    marginVertical: 7,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#dddddd',
    elevation: 3,
  },

  name: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#333333',
  },

  price: {
    color: 'green',
    fontSize: 16,
    marginTop: 5,
  },

  details: {
    color: '#666666',
    marginTop: 5,
  },

  add: {
    color: '#9A3412',
    fontWeight: 'bold',
    marginTop: 10,
  },
});