type CountyProfile = {
  name: string;
  fipsCode: string;
  population: number;
  raceBreakdown: { [race: string]: number };
  medianIncome: number;
  povertyRate: number;
  educationLevels: { [level: string]: number };
  housingStats: {
    ownerOccupied: number;
    renterOccupied: number;
  };
  officials: {
    federal: Official[];
    state: Official[];
    local: Official[];
  };
  recentVotes: VoteItem[];
  upcomingElections: ElectionItem[]
};

type Candidate = {
  name: string;
  office: string;
  party: string;
  photoUrl?: string;
  candidateUrl?: string;
  sponsoredBills: BillItem[];
  recentVotes: VoteItem[];
};

type Representative = {
  name: string;
  office: string;
  party: string;
  photoUrl?: string;
  candidateUrl?: string;
  district?: string;
  sponsoredBills?: { billId: string; title: string; status: string }[];
  recentVotes?: { billId: string; position: string; date: string }[];
};

type Official = Candidate | Representative;

type ElectionItem = {
  electionId: string;
  name: string;
  electionDay: string;
  earlyVoteStart?: string;
  address: string;
  candidates: { name: string; party: string }[];
};

type BillItem = {
  billId: string;
  title: string;
  sponsor: string;
  introducedOn: string;
  latestAction: string;
  status: string;
  summary: string;
  voteDate?: string;
  voteResult?: string;
};

type VoteItem = {

}