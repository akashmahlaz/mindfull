import { Card, CardContent } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { H2, H3, P } from '@/components/ui/typography';
import { useApiService } from '@/lib/api';
import { useUser } from '@clerk/clerk-expo';
import {
    Call,
    CallParticipantsList,
    StreamCall,
    useCallStateHooks,
    useStreamVideoClient,
} from '@stream-io/video-react-native-sdk';
import React, { useState } from 'react';
import { Alert, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CallUserScreen() {
  const { user } = useUser();
  const client = useStreamVideoClient();
  const apiService = useApiService();
    const [targetUserId, setTargetUserId] = useState('');
  const [call, setCall] = useState<Call | null>(null);
  const [callId, setCallId] = useState('');
  const [isInCall, setIsInCall] = useState(false);
  const [isCreatingCall, setIsCreatingCall] = useState(false);

  const startCall = async () => {
    if (!client || !user || !targetUserId.trim()) {
      Alert.alert('Error', 'Please enter a valid user ID');
      return;
    }

    try {
      setIsCreatingCall(true);
      
      // Create call using backend API
      console.log('🔄 Creating call with backend API...');
      const { callId: newCallId } = await apiService.createCall(targetUserId);
      
      // Get the call instance from Stream
      const newCall = client.call('default', newCallId);
      
      // Join the call
      await newCall.join({ create: true });
      
      setCall(newCall);
      setCallId(newCallId);
      setIsInCall(true);
      
      console.log('✅ Call created and joined successfully');
      Alert.alert('Success', `Calling user: ${targetUserId}`);    } catch (error) {
      console.error('❌ Failed to start call:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      Alert.alert('Error', `Failed to start call: ${errorMessage}`);
    } finally {
      setIsCreatingCall(false);
    }
  };

  const endCall = async () => {
    if (call) {
      try {
        await call.leave();
        setCall(null);
        setCallId('');
        setIsInCall(false);
        Alert.alert('Call Ended', 'You have left the call');
      } catch (error) {
        console.error('Failed to end call:', error);
      }
    }
  };

  const joinCallById = async () => {
    if (!client || !callId.trim()) {
      Alert.alert('Error', 'Please enter a valid call ID');
      return;
    }

    try {
      const existingCall = client.call('default', callId);
      await existingCall.join();
      
      setCall(existingCall);
      setIsInCall(true);
      
      Alert.alert('Success', `Joined call: ${callId}`);
    } catch (error) {
      console.error('Failed to join call:', error);
      Alert.alert('Error', 'Failed to join call. Please check the call ID.');
    }
  };

  if (isInCall && call) {
    return (
      <StreamCall call={call}>
        <VideoCallUI onEndCall={endCall} />
      </StreamCall>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="px-6 pt-8">
        <H2 className="mb-6">Video Calling</H2>
        
        {user && (
          <Card className="mb-6">
            <CardContent className="p-4">
              <Text className="text-sm text-muted-foreground mb-2">Your User ID:</Text>
              <Text className="font-mono text-lg font-bold">{user.id}</Text>
              <P className="text-sm text-muted-foreground mt-2">
                Share this ID with others so they can call you
              </P>
            </CardContent>
          </Card>
        )}

        {/* Start a Call */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <H3 className="mb-4">Call Someone</H3>
            <Text className="text-sm text-muted-foreground mb-2">
              Enter the User ID of the person you want to call:
            </Text>
            <TextInput
              className="border border-border rounded-lg p-3 mb-4 text-foreground bg-background"
              placeholder="Enter user ID (e.g., user_abc123)"
              value={targetUserId}
              onChangeText={setTargetUserId}
              autoCapitalize="none"
            />            <TouchableOpacity
              className={`rounded-lg p-3 ${isCreatingCall ? 'bg-muted' : 'bg-primary'}`}
              onPress={startCall}
              disabled={isCreatingCall}
            >
              <Text className={`text-center font-medium ${isCreatingCall ? 'text-muted-foreground' : 'text-primary-foreground'}`}>
                {isCreatingCall ? 'Creating Call...' : 'Start Call'}
              </Text>
            </TouchableOpacity>
          </CardContent>
        </Card>

        {/* Join a Call */}
        <Card>
          <CardContent className="p-4">
            <H3 className="mb-4">Join Call by ID</H3>
            <Text className="text-sm text-muted-foreground mb-2">
              Enter the Call ID to join an existing call:
            </Text>
            <TextInput
              className="border border-border rounded-lg p-3 mb-4 text-foreground bg-background"
              placeholder="Enter call ID"
              value={callId}
              onChangeText={setCallId}
              autoCapitalize="none"
            />
            <TouchableOpacity
              className="bg-secondary rounded-lg p-3"
              onPress={joinCallById}
            >
              <Text className="text-secondary-foreground text-center font-medium">
                Join Call
              </Text>
            </TouchableOpacity>
          </CardContent>
        </Card>
      </View>
    </SafeAreaView>
  );
}

// Video Call UI Component
function VideoCallUI({ onEndCall }: { onEndCall: () => void }) {
  const { useParticipants, useCallCallingState } = useCallStateHooks();
  const participants = useParticipants();
  const callingState = useCallCallingState();

  return (
    <SafeAreaView className="flex-1 bg-black">
      <View className="flex-1">
        {/* Participants Video */}
        <View className="flex-1">
          <CallParticipantsList participants={participants} />
        </View>

        {/* Call Status */}
        <View className="absolute top-12 left-0 right-0 items-center">
          <View className="bg-black/50 px-4 py-2 rounded-full">
            <Text className="text-white">Status: {callingState}</Text>
          </View>
        </View>

        {/* Call Controls */}
        <View className="absolute bottom-12 left-0 right-0">
          <View className="flex-row justify-center space-x-4 px-6">
            <TouchableOpacity
              className="bg-red-600 w-16 h-16 rounded-full items-center justify-center"
              onPress={onEndCall}
            >
              <Text className="text-white text-2xl">📞</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
