import { StreamVideoClient, User } from '@stream-io/video-react-native-sdk';
import { apiService } from './api';

// Your Stream API Key from environment variables
const API_KEY = process.env.EXPO_PUBLIC_STREAM_API_KEY || 'egq2n55kb4yn';

/**
 * Create Stream client with real user authentication
 */
export async function createStreamClient(clerkUser: any): Promise<StreamVideoClient> {
  try {
    // Get Stream token from backend
    const { token, user: streamUser } = await apiService.generateStreamToken(clerkUser.id);
    
    // Create Stream user from Clerk user
    const user: User = {
      id: clerkUser.id,
      name: clerkUser.fullName || clerkUser.emailAddresses[0]?.emailAddress || 'User',
      image: clerkUser.imageUrl,
      custom: {
        email: clerkUser.emailAddresses[0]?.emailAddress,
        firstName: clerkUser.firstName,
        lastName: clerkUser.lastName,
      }
    };

    // Create Stream client with real token
    const client = new StreamVideoClient({
      apiKey: API_KEY,
      user,
      token,
    });

    console.log('✅ Stream client created with real authentication');
    return client;
  } catch (error) {
    console.error('❌ Failed to create authenticated Stream client:', error);
    throw error;
  }
}

/**
 * Create development Stream client for testing
 */
export function createDevStreamClient(): StreamVideoClient {
  console.log('⚠️ Using development Stream client with test credentials');
  
  // Use the user ID that matches the token (PROXY)
  const devUserId = 'PROXY';
  
  return new StreamVideoClient({
    apiKey: API_KEY,
    user: {
      id: devUserId,
      name: 'Development User',
      image: 'https://getstream.io/random_png/?name=dev-user',
    },
    // Use the provided dev token which is for user "PROXY"
    token: process.env.EXPO_PUBLIC_STREAM_TOKEN || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJodHRwczovL3Byb250by5nZXRzdHJlYW0uaW8iLCJzdWIiOiJ1c2VyL1BST1hZIiwidXNlcl9pZCI6IlBST1hZIiwidmFsaWRpdHlfaW5fc2Vjb25kcyI6NjA0ODAwLCJpYXQiOjE3NDkyMjU3MDgsImV4cCI6MTc0OTgzMDUwOH0.HY4bp5gxITxWo2tHeVs4M7XsH8IND8ULgwSwrft_ITM',
  });
}

export { API_KEY };

