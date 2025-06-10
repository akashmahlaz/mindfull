import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  StreamVideo,
  StreamVideoClient,
  StreamCall,
  CallContent,
  useStreamVideoClient,
} from '@stream-io/video-react-native-sdk';
import { Card, CardContent } from '@/components/ui/card';
import { H1, H2, P } from '@/components/ui/typography';
import { useRouter } from 'expo-router';

interface VideoCallScreenProps {
  callId?: string;
  userId?: string;
  userToken?: string;
}

export default function VideoCallScreen({ 
  callId = 'default-call',
  userId = 'default-user',
  userToken = 'your-token-here'
}: VideoCallScreenProps) {
  const router = useRouter();
  const client = useStreamVideoClient();

  const startCall = async () => {
    try {
      if (!client) {
        Alert.alert('Error', 'Video client not initialized');
        return;
      }

      const call = client.call('default', callId);
      await call.join({ create: true });
      
      // Navigate to call screen or handle call UI
      Alert.alert('Success', 'Call started successfully!');
    } catch (error) {
      console.error('Error starting call:', error);
      Alert.alert('Error', 'Failed to start call');
    }
  };

  const joinCall = async () => {
    try {
      if (!client) {
        Alert.alert('Error', 'Video client not initialized');
        return;
      }

      const call = client.call('default', callId);
      await call.join();
      
      Alert.alert('Success', 'Joined call successfully!');
    } catch (error) {
      console.error('Error joining call:', error);
      Alert.alert('Error', 'Failed to join call');
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 px-6 py-8">
        <H1 className="mb-4">Video Calls</H1>
        <P className="text-muted-foreground mb-8">
          Connect with others through high-quality video calls
        </P>

        <Card className="mb-6">
          <CardContent className="p-6">
            <H2 className="mb-4">Quick Start</H2>
            
            <TouchableOpacity 
              onPress={startCall}
              className="bg-primary rounded-xl p-4 mb-4"
            >
              <Text className="text-primary-foreground text-center font-medium">
                Start New Call
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              onPress={joinCall}
              className="bg-secondary rounded-xl p-4 mb-4"
            >
              <Text className="text-secondary-foreground text-center font-medium">
                Join Existing Call
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              onPress={() => router.back()}
              className="bg-muted rounded-xl p-4"
            >
              <Text className="text-muted-foreground text-center font-medium">
                Back to Home
              </Text>
            </TouchableOpacity>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <H2 className="mb-4">Call Information</H2>
            <Text className="text-sm text-muted-foreground mb-2">
              Call ID: {callId}
            </Text>
            <Text className="text-sm text-muted-foreground">
              User ID: {userId}
            </Text>
          </CardContent>
        </Card>
      </View>
    </SafeAreaView>
  );
}
