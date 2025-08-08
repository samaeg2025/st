import api from './api';

export interface Character {
  _id: string;
  arabicName: string;
  englishName: string;
  description: string;
  defaultImage: string;
  additionalImages: string[];
  currentPartner?: string;
  currentEnemy?: string;
  currentRank: number;
  currentPower: number;
  createdAt: string;
  updatedAt: string;
}

// Description: Get all characters
// Endpoint: GET /api/characters
// Request: {}
// Response: { characters: Character[] }
export const getCharacters = () => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        characters: [
          {
            _id: 'char1',
            arabicName: 'المحارب الشجاع',
            englishName: 'Brave Warrior',
            description: 'A legendary warrior known for his courage and strength in battle.',
            defaultImage: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop&crop=face',
            additionalImages: [
              'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
              'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=300&fit=crop'
            ],
            currentPartner: 'char2',
            currentEnemy: 'char3',
            currentRank: 1,
            currentPower: 95,
            createdAt: '2024-01-10T08:00:00Z',
            updatedAt: '2024-01-15T12:00:00Z'
          },
          {
            _id: 'char2',
            arabicName: 'الساحرة الحكيمة',
            englishName: 'Wise Sorceress',
            description: 'A powerful magic user with ancient knowledge and mystical abilities.',
            defaultImage: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=400&h=400&fit=crop&crop=face',
            additionalImages: [
              'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=400&h=300&fit=crop'
            ],
            currentPartner: 'char1',
            currentEnemy: 'char4',
            currentRank: 2,
            currentPower: 88,
            createdAt: '2024-01-11T09:30:00Z',
            updatedAt: '2024-01-14T16:45:00Z'
          },
          {
            _id: 'char3',
            arabicName: 'الشرير المظلم',
            englishName: 'Dark Villain',
            description: 'An evil antagonist seeking to conquer the realm with dark magic.',
            defaultImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
            additionalImages: [
              'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
              'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=300&fit=crop',
              'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=300&fit=crop'
            ],
            currentEnemy: 'char1',
            currentRank: 3,
            currentPower: 82,
            createdAt: '2024-01-12T14:15:00Z',
            updatedAt: '2024-01-13T11:20:00Z'
          }
        ]
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get('/api/characters');
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Get character by ID
// Endpoint: GET /api/characters/:id
// Request: {}
// Response: { character: Character }
export const getCharacterById = (id: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        character: {
          _id: id,
          arabicName: 'المحارب الشجاع',
          englishName: 'Brave Warrior',
          description: 'A legendary warrior known for his courage and strength in battle. He has traveled across many lands, facing countless enemies and protecting the innocent.',
          defaultImage: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop&crop=face',
          additionalImages: [
            'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
            'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=300&fit=crop'
          ],
          currentPartner: 'char2',
          currentEnemy: 'char3',
          currentRank: 1,
          currentPower: 95,
          createdAt: '2024-01-10T08:00:00Z',
          updatedAt: '2024-01-15T12:00:00Z'
        }
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.get(`/api/characters/${id}`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Create a new character with images
// Endpoint: POST /api/characters
// Request: FormData with character data and image files
// Response: { success: boolean, character: Character }
export const createCharacter = (data: Partial<Character>, defaultImageFile?: File, additionalImageFiles?: File[]) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      // In real implementation, files would be uploaded and URLs returned
      const mockImageUrls = {
        defaultImage: defaultImageFile ? URL.createObjectURL(defaultImageFile) : 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop&crop=face',
        additionalImages: additionalImageFiles?.map(file => URL.createObjectURL(file)) || []
      };

      resolve({
        success: true,
        character: {
          _id: Date.now().toString(),
          ...data,
          ...mockImageUrls,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      });
    }, 1000);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   const formData = new FormData();
  //   Object.keys(data).forEach(key => {
  //     if (data[key] !== undefined) {
  //       formData.append(key, data[key]);
  //     }
  //   });
  //   if (defaultImageFile) {
  //     formData.append('defaultImage', defaultImageFile);
  //   }
  //   if (additionalImageFiles) {
  //     additionalImageFiles.forEach((file, index) => {
  //       formData.append(`additionalImages`, file);
  //     });
  //   }
  //   return await api.post('/api/characters', formData, {
  //     headers: { 'Content-Type': 'multipart/form-data' }
  //   });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Update character with images
// Endpoint: PUT /api/characters/:id
// Request: FormData with character data and image files
// Response: { success: boolean, character: Character }
export const updateCharacter = (id: string, data: Partial<Character>, defaultImageFile?: File, additionalImageFiles?: File[]) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      // In real implementation, files would be uploaded and URLs returned
      const mockImageUrls: Partial<Character> = {};
      if (defaultImageFile) {
        mockImageUrls.defaultImage = URL.createObjectURL(defaultImageFile);
      }
      if (additionalImageFiles && additionalImageFiles.length > 0) {
        mockImageUrls.additionalImages = additionalImageFiles.map(file => URL.createObjectURL(file));
      }

      resolve({
        success: true,
        character: {
          _id: id,
          ...data,
          ...mockImageUrls,
          updatedAt: new Date().toISOString()
        }
      });
    }, 1000);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   const formData = new FormData();
  //   Object.keys(data).forEach(key => {
  //     if (data[key] !== undefined) {
  //       formData.append(key, data[key]);
  //     }
  //   });
  //   if (defaultImageFile) {
  //     formData.append('defaultImage', defaultImageFile);
  //   }
  //   if (additionalImageFiles) {
  //     additionalImageFiles.forEach((file, index) => {
  //       formData.append(`additionalImages`, file);
  //     });
  //   }
  //   return await api.put(`/api/characters/${id}`, formData, {
  //     headers: { 'Content-Type': 'multipart/form-data' }
  //   });
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};

// Description: Delete character
// Endpoint: DELETE /api/characters/:id
// Request: {}
// Response: { success: boolean, message: string }
export const deleteCharacter = (id: string) => {
  // Mocking the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        message: 'Character deleted successfully'
      });
    }, 500);
  });
  // Uncomment the below lines to make an actual API call
  // try {
  //   return await api.delete(`/api/characters/${id}`);
  // } catch (error) {
  //   throw new Error(error?.response?.data?.message || error.message);
  // }
};