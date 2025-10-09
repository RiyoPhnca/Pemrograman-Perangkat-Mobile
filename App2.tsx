import React from 'react';
import { Text, View } from 'react-native';

const Greeting = ({ name }) => {
  return (
    <View
      style={{ justifyContent: 'center', alignItems: 'center', marginTop: 60 }}
    >
      <Text
        style={{
          fontSize: 20,
          color: 'blue',
          fontWeight: 'bold',
        }}
      >
        {' '}
        Halo, {name} !{' '}
      </Text>
    </View>
  );
};

export default function App2() {
  return (
    <View>
      <Greeting name="Riyo Phanca" />
    </View>
  );
}
