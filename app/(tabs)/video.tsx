import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  StreamVideo,
  StreamVideoClient,
  User,
} from '@stream-io/video-react-native-sdk';
import { useUser } from '@clerk/clerk-expo';
import { Card, CardContent } from '@/components/ui/card';
import { H1, H2, P, Muted } from '@/components/ui/typography';
import VideoCallScreen from '@/components/VideoCallScreen';

// You'll need to get this from Stream Dashboard
const API_KEY = 'YOUR_STREAM_API_KEY';

export default function VideoPage() {
  const { user: clerkUser } = useUser();
  const [client, setClient] = useState<StreamVideoClient | null>(null);
  const [isClientReady, setIsClientReady] = useState(false);

  useEffect(() => {
    const initializeClient = async () => {
      if (!clerkUser) return;

      try {
        // You'll need to implement token generation on your backend
        // For now, using a placeholder token
        const userToken = 'YOUR_USER_TOKEN_HERE';

        const user: User = {
          id: clerkUser.id,
          name: clerkUser.emailAddresses[0]?.emailAddress || 'User',
          image: clerkUser.imageUrl,
        };

        const streamClient = new StreamVideoClient({
          apiKey: API_KEY,
          user,
          token: userToken,
        });

        setClient(streamClient);
        setIsClientReady(true);
      } catch (error) {
        console.error('Error initializing Stream client:', error);
        Alert.alert('Error', 'Failed to initialize video client');
      }
    };

    initializeClient();

    return () => {
      if (client) {
        client.disconnectUser();
      }
    };
  }, [clerkUser]);

  if (!clerkUser) {
    return (
      <SafeAreaView className="flex-1 bg-background">
        <View className="flex-1 justify-center items-center px-6">
          <H1 className="mb-4 text-center">Authentication Required</H1>
          <P className="text-center text-muted-foreground">
            Please sign in to access video calling features
          </P>
        </View>
      </SafeAreaView>
    );
  }

  if (!isClientReady || !client) {
    return (
      <SafeAreaView className="flex-1 bg-background">
        <View className="flex-1 justify-center items-center px-6">
          <H1 className="mb-4 text-center">Loading...</H1>
          <P className="text-center text-muted-foreground">
            Initializing video client
          </P>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <StreamVideo client={client}>
      <VideoCallScreen 
        userId={clerkUser.id}
        callId="mindful-call-123"
      />
    </StreamVideo>
  );
}
