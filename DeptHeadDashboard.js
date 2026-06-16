import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function DeptHeadDashboard({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.welcome}>Department Head Portal</Text>
      <TouchableOpacity 
        style={styles.btn} 
        onPress={() => navigation.reset({ index: 0, routes: [{ name: 'Auth' }] })}
      >
        <Text style={styles.btnText}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0d1117', alignItems: 'center', justifyContent: 'center' },
  welcome: { color: '#cda250', fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
  btn: { backgroundColor: '#f85149', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 6 },
  btnText: { color: '#fff', fontWeight: 'bold' }
});