import api from './api';

export interface Story {
  _id: string;
  title: string;
  language: 'arabic' | 'english';
  creationMethod: 'manual' | 'ai';
  characters: string[];
  genre: string;
  defaultImage: string;
  additionalImages: string[];
  content: string;
  aiInstructions?: string;
  createdAt: string;
  updatedAt: string;
}

// Description: Get all stories
// Endpoint: GET /api/stories
// Request: {}
// Response: { stories: Story[] }
export const getStories = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        stories: [
          {
            _id: '1',
            title: 'The Great Adventure',
            language: 'english',
            creationMethod: 'manual',
            characters: ['char1', 'char2'],
            genre: 'adventure',
            defaultImage: '/images/story1.jpg',
            additionalImages: ['/images/story1_1.jpg', '/images/story1_2.jpg'],
            content: 'Once upon a time, in a land far away, there lived a brave warrior who embarked on an epic quest to save the kingdom from an ancient evil that threatened to destroy everything he held dear.',
            createdAt: '2024-01-15T10:30:00Z',
            updatedAt: '2024-01-15T10:30:00Z'
          },
          {
            _id: '2',
            title: 'قصة الأبطال',
            language: 'arabic',
            creationMethod: 'ai',
            characters: ['char3', 'char4'],
            genre: 'fantasy',
            defaultImage: '/images/story2.jpg',
            additionalImages: ['/images/story2_1.jpg'],
            content: 'في زمن بعيد، كان هناك مملكة عظيمة يحكمها ملك عادل وحكيم. وفي يوم من الأيام، ظهر تهديد جديد يهدد السلام والأمان في المملكة.',
            aiInstructions: 'Create an epic fantasy story with heroes',
            createdAt: '2024-01-14T15:20:00Z',
            updatedAt: '2024-01-14T15:20:00Z'
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/stories');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Get story by ID
// Endpoint: GET /api/stories/:id
// Request: {}
// Response: { story: Story }
export const getStoryById = (id: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        story: {
          _id: id,
          title: 'The Great Adventure',
          language: 'english',
          creationMethod: 'manual',
          characters: ['char1', 'char2'],
          genre: 'adventure',
          defaultImage: '/images/story1.jpg',
          additionalImages: ['/images/story1_1.jpg', '/images/story1_2.jpg'],
          content: 'Once upon a time, in a land far away, there lived a brave warrior who embarked on an epic quest to save the kingdom from an ancient evil that threatened to destroy everything he held dear. The warrior, known for his courage and determination, gathered a group of loyal companions to join him on this perilous journey.',
          createdAt: '2024-01-15T10:30:00Z',
          updatedAt: '2024-01-15T10:30:00Z'
        }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get(`/api/stories/${id}`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Create a new story
// Endpoint: POST /api/stories
// Request: { title: string, language: string, creationMethod: string, characters: string[], genre: string, content?: string, aiInstructions?: string }
// Response: { success: boolean, story: Story }
export const createStory = (data: Partial<Story>) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        story: {
          _id: Date.now().toString(),
          ...data,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      });
    }, 1000);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.post('/api/stories', data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Update story
// Endpoint: PUT /api/stories/:id
// Request: { title?: string, language?: string, content?: string, etc. }
// Response: { success: boolean, story: Story }
export const updateStory = (id: string, data: Partial<Story>) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        story: {
          _id: id,
          ...data,
          updatedAt: new Date().toISOString()
        }
      });
    }, 1000);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.put(`/api/stories/${id}`, data);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Delete story
// Endpoint: DELETE /api/stories/:id
// Request: {}
// Response: { success: boolean, message: string }
export const deleteStory = (id: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Story deleted successfully'
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.delete(`/api/stories/${id}`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};