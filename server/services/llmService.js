const axios = require('axios');
const dotenv = require('dotenv');

dotenv.config(); // Load environment variables

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyDR64k0pvY_D2IwrzKl6BhgreV9VwJFLEI';
const GEMINI_API_URL = 'https://gemini.googleapis.com/v1beta2/text/completions:generate';

const MAX_RETRIES = 3;
const RETRY_DELAY = 1000;

// Sleep function for retrying API calls
async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Function to send a request to Gemini AI
async function sendRequestToGemini(message) {
  console.log(`Sending request to Gemini with message: "${message}"`); // Log the incoming message
  
  for (let i = 0; i < MAX_RETRIES; i++) {
    try {
      const response = await axios.post(
        GEMINI_API_URL,
        {
          prompt: message,
          model: 'gemini-1.5-turbo',  // Ensure you're using the correct model name
          temperature: 0.7,
          max_tokens: 1024,
        },
        {
          headers: {
            Authorization: `Bearer ${GEMINI_API_KEY}`,
            'Content-Type': 'application/json',
          },
        }
      );
      
      console.log('Gemini Response:', response.data); // Log the response data
      return response.data.choices[0].text;
    } catch (error) {
      console.error(`Error sending request to Gemini (attempt ${i + 1}):`, error.message);
      if (i === MAX_RETRIES - 1) throw error;
      await sleep(RETRY_DELAY);
    }
  }
}

module.exports = { sendRequestToGemini };
