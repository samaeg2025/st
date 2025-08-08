import api from './api';

export interface WrestlingMatch {
  _id: string;
  name: string;
  type: 'single' | 'tag-team';
  mode: 'manual' | 'ai';
  wrestlers: string[];
  speed: 'normal' | 'fast' | 'slow';
  status: 'pending' | 'in-progress' | 'completed';
  winner?: string;
  matchLog: MatchLogEntry[];
  createdAt: string;
  updatedAt: string;
}

export interface MatchLogEntry {
  id: string;
  wrestler: string;
  move: string;
  target: string;
  hit: boolean;
  damage: number;
  timestamp: string;
}

export interface WrestlingMove {
  _id: string;
  name: string;
  damage: number;
  hitChance: number;
  description: string;
}

// Description: Get all wrestling matches
// Endpoint: GET /api/wrestling/matches
// Request: {}
// Response: { matches: WrestlingMatch[] }
export const getWrestlingMatches = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        matches: [
          {
            _id: 'match1',
            name: 'Epic Showdown',
            type: 'single',
            mode: 'manual',
            wrestlers: ['char1', 'char3'],
            speed: 'normal',
            status: 'completed',
            winner: 'char1',
            matchLog: [
              {
                id: '1',
                wrestler: 'char1',
                move: 'Power Slam',
                target: 'char3',
                hit: true,
                damage: 15,
                timestamp: '2024-01-15T14:30:00Z'
              }
            ],
            createdAt: '2024-01-15T14:00:00Z',
            updatedAt: '2024-01-15T14:45:00Z'
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/wrestling/matches');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Get wrestling moves
// Endpoint: GET /api/wrestling/moves
// Request: {}
// Response: { moves: WrestlingMove[] }
export const getWrestlingMoves = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        moves: [
          {
            _id: 'move1',
            name: 'Power Slam',
            damage: 15,
            hitChance: 80,
            description: 'A powerful slam that deals significant damage'
          },
          {
            _id: 'move2',
            name: 'Quick Jab',
            damage: 8,
            hitChance: 95,
            description: 'A fast jab with high accuracy'
          },
          {
            _id: 'move3',
            name: 'Devastating Finisher',
            damage: 25,
            hitChance: 60,
            description: 'A high-risk, high-reward finishing move'
          },
          {
            _id: 'move4',
            name: 'Block',
            damage: 0,
            hitChance: 70,
            description: 'Attempt to block incoming attacks'
          }
        ]
      });
    }, 300);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/wrestling/moves');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Create a new wrestling match
// Endpoint: POST /api/wrestling/matches
// Request: { name: string, type: string, mode: string, wrestlers: string[], speed: string }
// Response: { success: boolean, match: WrestlingMatch }
export const createWrestlingMatch = (data: Partial<WrestlingMatch>) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        match: {
          _id: Date.now().toString(),
          ...data,
          status: 'pending',
          matchLog: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      });
    }, 1000);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/wrestling/matches', data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Get match by ID
// Endpoint: GET /api/wrestling/matches/:id
// Request: {}
// Response: { match: WrestlingMatch }
export const getMatchById = (id: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        match: {
          _id: id,
          name: 'Epic Showdown',
          type: 'single',
          mode: 'manual',
          wrestlers: ['char1', 'char3'],
          speed: 'normal',
          status: 'pending',
          matchLog: [],
          createdAt: '2024-01-15T14:00:00Z',
          updatedAt: '2024-01-15T14:00:00Z'
        }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get(`/api/wrestling/matches/${id}`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};