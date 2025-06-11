import { Text } from '@/components/ui/text';
import { useApiService } from '@/lib/api';
import { createDevStreamClient, createStreamClient } from '@/lib/stream';
import { useUser } from '@clerk/clerk-expo';
import {
  StreamVideo,
  StreamVideoClient,
} from '@stream-io/video-react-native-sdk';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

interface StreamVideoProviderProps {
  children: React.ReactNode;
}

export const StreamVideoProvider: React.FC<StreamVideoProviderProps> = ({ children }) => {
  const { user, isLoaded } = useUser();
  const [client, setClient] = useState<StreamVideoClient | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Initialize API service
  const apiService = useApiService();
  useEffect(() => {
    if (!isLoaded) return;

    const initializeClient = async () => {
      try {
        setIsConnecting(true);
        setError(null);
        
        let streamClient: StreamVideoClient;
        
        if (user) {
          // Production: Use real user with backend token
          console.log('🔄 Initializing Stream client with real authentication...');
          
          // First, sync user to database to ensure they exist
          try {
            console.log('🔄 Syncing user to database...');
            await apiService.syncUser({
              clerkId: user.id,
              email: user.emailAddresses[0]?.emailAddress || '',
              firstName: user.firstName || '',
              lastName: user.lastName || '',
              name: user.fullName || '',
              imageUrl: user.imageUrl || ''
            });
            console.log('✅ User synced to database');
          } catch (syncError) {
            console.warn('⚠️ Failed to sync user, continuing anyway:', syncError);
          }
          
          streamClient = await createStreamClient(user);
        } else {
          // Development: Use test credentials
          console.log('🔄 Initializing Stream client with development credentials...');
          streamClient = createDevStreamClient();
        }

        setClient(streamClient);
        console.log('✅ Stream client initialized successfully');
      } catch (error) {
        console.error('❌ Failed to initialize Stream client:', error);
        setError('Failed to initialize video service. Using fallback mode.');
        
        // Fallback to dev client
        const devClient = createDevStreamClient();
        setClient(devClient);
      } finally {
        setIsConnecting(false);
      }
    };

    initializeClient();

    // Cleanup on unmount
    return () => {
      if (client) {
        client.disconnectUser();
      }
    };
  }, [user, isLoaded]);

  if (!isLoaded || isConnecting) {
    return (
      <View className="flex-1 justify-center items-center bg-background">
        <ActivityIndicator size="large" />
        <Text className="mt-4 text-muted-foreground">
          Connecting to video service...
        </Text>
      </View>
    );
  }
  if (!client) {
    return (
      <View className="flex-1 justify-center items-center bg-background">
        <Text className="text-destructive mb-2">
          Failed to connect to video service
        </Text>
        {error && (
          <Text className="text-sm text-muted-foreground text-center px-4">
            {error}
          </Text>
        )}
      </View>
    );
  }

  return (
    <StreamVideo client={client}>
      {children}
    </StreamVideo>
  );
};
