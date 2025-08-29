import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, Platform } from 'react-native';
import {BillItem, ElectionItem} from "./types"
const CONGRESS_API_KEY = 'YOUR_KEY';
const BILLS_ENDPOINT = 'https://api.congress.gov/v3/bill'; // Adjust per docs

type CurrentBill = {
  bill_id: string;
  title: string;
  sponsor: { name: string };
  introduced_on: string;
  history: { latest_major_action_date: string };
  status: string;
  summary: { short: string };
};

export default function BillsList() {
  const [bills, setBills] = useState<BillItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${BILLS_ENDPOINT}?order=introduced_on&limit=20&apikey=${CONGRESS_API_KEY}`)
      .then(res => res.json())
      .then(json => {
        const items: BillItem[] = json.bills.map((b: CurrentBill) => ({
          billId: b.bill_id,
          title: b.title,
          sponsor: b.sponsor.name,
          introducedOn: b.introduced_on,
          latestAction: b.history.latest_major_action_date,
          status: b.status,
          summary: b.summary.short,
        }));
        setBills(items);
      })
      .catch(e => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  const renderItem = ({ item }: { item: BillItem }) => (
    <TouchableOpacity style={styles.item}>
      <Text style={styles.title}>{item.billId}: {item.title}</Text>
      <Text style={styles.subtext}>Introduced: {item.introducedOn}</Text>
      <Text style={styles.subtext}>Status: {item.status}</Text>
    </TouchableOpacity>
  );

  return loading 
    ? <ActivityIndicator style={styles.centered} size="large" /> 
    : <FlatList data={bills} renderItem={renderItem} keyExtractor={i => i.billId} style={styles.list} />;
}

const styles = StyleSheet.create({
  list: { flex: 1 },
  centered: { flex:1, justifyContent:'center', alignItems:'center' },
  item: { padding:15, borderBottomWidth:1, borderColor:'#ccc' },
  title: { fontWeight:'bold' },
  subtext: { color:'#555' },
});