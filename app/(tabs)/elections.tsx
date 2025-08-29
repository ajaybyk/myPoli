import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import {Person, Candidate,} from './types'

const GOOGLE_KEY = 'YOUR_GOOGLE_KEY';
const SAMPLE_ADDRESS = '100 Main St, Anytown, USA';

type CurrentElection = {
    electionId: number;
    name: string;
    electionDay: string;
    earlyVoteStart: string;
    candidates: Candidate[];
}

export default function ElectionsList() {
  const [elections, setElections] = useState<ElectionItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://www.googleapis.com/civicinfo/v2/voterInfoQuery?address=${encodeURIComponent(SAMPLE_ADDRESS)}&key=${GOOGLE_KEY}`)
      .then(res => res.json())
      .then(json => {
        const items = json.election ? [{
          electionId: json.election.id,
          name: json.election.name,
          electionDay: json.election.electionDay,
          earlyVoteStart: json.earlyVoteSites?.[0]?.pollingHours, 
          address: SAMPLE_ADDRESS,
          candidates: json.contests.flatMap((c:CurrentElection) => c.candidates?.map((cand:candidates) => ({ name: cand.name, party: cand.party })) || [])
        }] : [];
        setElections(items);
      })
      .catch(e => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  const styles = StyleSheet.create({
  list: { flex: 1 },
  centered: { flex:1, justifyContent:'center', alignItems:'center' },
  item: { padding:15, borderBottomWidth:1, borderColor:'#ccc' },
  title: { fontWeight:'bold' },
  subtext: { color:'#555' },
});

  const renderItem = ({ item }: { item: ElectionItem }) => (
    <TouchableOpacity style={styles.item}>
      <Text style={styles.title}>{item.name}</Text>
      <Text style={styles.subtext}>Election Day: {item.electionDay}</Text>
      <Text style={styles.subtext}>
        Candidates: {item.candidates.map(c => `${c.name} (${c.party})`).join(', ')}
      </Text>
    </TouchableOpacity>
  );

  return loading 
    ? <ActivityIndicator style={styles.centered} size="large" /> 
    : <FlatList data={elections} renderItem={renderItem} keyExtractor={i => i.electionId} style={styles.list} />;
}