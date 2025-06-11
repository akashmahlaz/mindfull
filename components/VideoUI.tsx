import { Text } from '@/components/ui/text';
import { H2 } from '@/components/ui/typography';
import {
    CallParticipantsList,
    useCallStateHooks,
} from '@stream-io/video-react-native-sdk';
import React from 'react';
import { View } from 'react-native';
import { VideoControls } from './VideoControls';

export function VideoUI() {
  const { useParticipants, useCallSession } = useCallStateHooks();
  const participants = useParticipants();
  const session = useCallSession();

  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View className="p-6 bg-card border-b border-border">
        <H2 className="text-center">Mindfull Video Call</H2>
        <Text className="text-center text-muted-foreground mt-2">
          {participants.length} participant{participants.length !== 1 ? 's' : ''} connected
        </Text>
      </View>

      {/* Video Participants */}
      <View className="flex-1 p-4">
        <CallParticipantsList participants={participants} />
      </View>

      {/* Video Controls */}
      <VideoControls />
    </View>
  );
}
