import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import ElectionItem from 'C:\\Users\\ajayk\\BallotIQ\\app\\(tabs)\\elections.tsx'

const GOOGLE_KEY = 'YOUR_GOOGLE_CIVIC_KEY';
const CONGRESS_KEY = 'YOUR_CONGRESS_API_KEY';


export default function CandidateProfile({ address, officeFilter }) {
  const [loading, setLoading] = useState(true);
  const [candidate, setCandidate] = useState<Candidate | null>(null);

  useEffect(() => {
    async function fetchProfile() {
      try {
        // 1. Get upcoming election candidates from Google Civic API
        const civicRes = await fetch(
          `https://www.googleapis.com/civicinfo/v2/voterInfoQuery?address=${encodeURIComponent(address)}&key=${GOOGLE_KEY}`
        );
        const civicJson = await civicRes.json();
        // pick candidate for the officeFilter (e.g. 'U.S. House')
        const contest = civicJson.contests?.find((c)=> c.office === officeFilter);
        const cand = contest?.candidates?.[0] || null;

        let sponsored = [];
        let votes = [];
        if (cand && cand.party && contest.offices) {
          // 2. If candidate matches an incumbent, fetch member data from Congress.gov
          const memberId = cand.candidateUrl?.split('/').pop(); // simplistic placeholder
          const mres = await fetch(`https://api.congress.gov/v3/member/${memberId}?apikey=${CONGRESS_KEY}`);
          const mjson = await mres.json();
          sponsored = mjson.sponsoredBills || [];
          votes = mjson.recentVotes || [];
        }

        setCandidate({
          name: cand.name,
          office: contest.office,
          party: cand.party,
          photoUrl: cand.photoUrl,
          candidateUrl: cand.candidateUrl,
          sponsoredBills: sponsored,
          recentVotes: votes
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchProfile();
  }, [address]);

  if (loading) return <ActivityIndicator />;
  if (!candidate) return <Text>No candidate found</Text>;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.name}>{candidate.name}</Text>
      <Text style={styles.office}>{candidate.office}</Text>
      <Text style={styles.party}>{candidate.party}</Text>
      {candidate.photoUrl && (
        <Image source={{ uri: candidate.photoUrl }} style={styles.photo} />
      )}

      {candidate.sponsoredBills?.length > 0 && (
        <>
          <Text style={styles.section}>Sponsored Bills</Text>
          {candidate.sponsoredBills.map(b => (
            <Text key={b.billId}>{b.billId}: {b.title} ({b.status})</Text>
          ))}
        </>
      )}
      {candidate.recentVotes?.length > 0 && (
        <>
          <Text style={styles.section}>Recent Votes</Text>
          {candidate.recentVotes.map(v => (
            <Text key={v.billId}>
              {v.date}: {v.billId} — {v.position}
            </Text>
          ))}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  name: { fontSize: 24, fontWeight: 'bold' },
  office: { fontSize: 18 },
  party: { marginBottom: 10 },
  photo: { width: 120, height: 120, borderRadius: 60 },
  section: { marginTop: 20, fontWeight: '600' }
});