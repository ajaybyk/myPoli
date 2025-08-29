import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const ElectionEntry = ({ election, onPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={() => onPress(election)}>
      <View>
        <Text style={styles.title}>{election.title}</Text>
        <Text style={styles.subtext}>Early Voting: {election.earlyVotingDate}</Text>
        <Text style={styles.subtext}>Election Day: {election.electionDate}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  subtext: {
    fontSize: 14,
    color: '#555',
  },
});

export default ElectionEntry;