import {
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';

export default function MyButton({ title, onPress,age }) {
  return (
    <TouchableOpacity
      style={styles.btn}
      onPress={onPress}
      age={age}
    >
      <Text style={styles.btnText}>{title}</Text>
        <Text>{age}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: '#2563eb',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent:'center',
    margin: 10,
    height:40,
    width:200,
  },
  btnText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});