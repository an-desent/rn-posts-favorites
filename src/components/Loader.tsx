import React from 'react';
import {ActivityIndicator, StyleSheet, View} from 'react-native';

function Loader() {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#3f51b5" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f2f2f2',
  },
});

export default Loader;
