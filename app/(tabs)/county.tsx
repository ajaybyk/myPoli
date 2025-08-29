import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, Platform } from 'react-native';
import Constants from 'expo-constants';

const GOOGLE_CIVIC_API_KEY = 'YOUR_GOOGLE_CIVIC_API_KEY';
const CENSUS_API_KEY = 'YOUR_CENSUS_API_KEY';
const CONGRESS_API_KEY = 'YOUR_CONGRESS_API_KEY'; // Optional if using Congress.gov API or scraping

export default function CountyDemographics() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState({
    countyName: '',
    population: null,
    medianIncome: null,
    race: {},
    education: null,
    povertyRate: null,
    officials: [],
    congressActivity: [],
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const stateFIPS = '06'; // CA
        const countyFIPS = '075'; // San Francisco

        // Fetch census data
        const censusRes = await fetch(
          `https://api.census.gov/data/2022/acs/acs5?get=NAME,B01003_001E,B02001_002E,B19013_001E,B15003_022E,B17001_002E&for=county:${countyFIPS}&in=state:${stateFIPS}&key=${CENSUS_API_KEY}`
        );
        const censusJson = await censusRes.json();
        const [headers, values] = censusJson;
        const parsed = Object.fromEntries(headers.map((h, i) => [h, values[i]]));

        // Fetch Google Civic info
        const civicRes = await fetch(
          `https://www.googleapis.com/civicinfo/v2/representatives?address=San%20Francisco,CA&key=${GOOGLE_CIVIC_API_KEY}`
        );
        const civicJson = await civicRes.json();

        setData({
          countyName: parsed.NAME,
          population: parsed.B01003_001E,
          medianIncome: parsed.B19013_001E,
          race: {
            white: parsed.B02001_002E,
          },
          education: parsed.B15003_022E,
          povertyRate: parsed.B17001_002E,
          officials: civicJson.officials || [],
          congressActivity: [], // Leave empty or populate if using legislative API
        });
      } catch (err) {
        console.error(err);
        setError('Failed to load data.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="blue" />
        <Text>Loading county data...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>County: {data.countyName}</Text>
      <Text style={styles.item}>Population: {data.population}</Text>
      <Text style={styles.item}>Median Income: ${data.medianIncome}</Text>
      <Text style={styles.item}>White Population: {data.race.white}</Text>
      <Text style={styles.item}>Bachelor's Degrees or Higher: {data.education}</Text>
      <Text style={styles.item}>People Below Poverty Line: {data.povertyRate}</Text>

      <Text style={styles.sectionHeader}>Elected Officials</Text>
      {data.officials.map((official, idx) => (
        <View key={idx} style={styles.card}>
          <Text style={styles.cardTitle}>{official.name}</Text>
          <Text>{official.party}</Text>
          {official.phones && <Text>Phone: {official.phones[0]}</Text>}
          {official.emails && <Text>Email: {official.emails[0]}</Text>}
        </View>
      ))}

      {/* Placeholder for future congressional activity */}
      {/* <Text style={styles.sectionHeader}>Congressional Activity</Text> */}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: Constants.statusBarHeight,
    padding: 20,
    backgroundColor: '#f4f4f4',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  item: {
    fontSize: 16,
    marginBottom: 10,
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 10,
  },
  card: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4,
  },
});