import { StreamVideoClient } from '@stream-io/video-react-native-sdk';

// Your Stream API Key (you'll need to get this from Stream Dashboard)
const API_KEY = 'YOUR_STREAM_API_KEY';

// Create the client
export const client = new StreamVideoClient({
  apiKey: API_KEY,
  // Add user and token here when implementing authentication
});

export { API_KEY };
