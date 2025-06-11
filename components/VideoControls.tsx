import { Text } from '@/components/ui/text';
import { useCallStateHooks } from '@stream-io/video-react-native-sdk';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';

export const CameraButton = () => {
  const { useCameraState } = useCallStateHooks();
  const { camera, isMute } = useCameraState();
  
  return (
    <TouchableOpacity
      onPress={() => camera.toggle()}
      className={`px-4 py-3 rounded-xl ${
        isMute ? 'bg-red-500' : 'bg-green-500'
      } mx-2`}
    >
      <Text className="text-white text-center font-medium">
        {isMute ? '📹 Turn on camera' : '📹 Turn off camera'}
      </Text>
    </TouchableOpacity>
  );
};

export const MicrophoneButton = () => {
  const { useMicrophoneState } = useCallStateHooks();
  const { microphone, isMute } = useMicrophoneState();
  
  return (
    <TouchableOpacity
      onPress={() => microphone.toggle()}
      className={`px-4 py-3 rounded-xl ${
        isMute ? 'bg-red-500' : 'bg-green-500'
      } mx-2`}
    >
      <Text className="text-white text-center font-medium">
        {isMute ? '🎤 Turn on microphone' : '🎤 Turn off microphone'}
      </Text>
    </TouchableOpacity>
  );
};

export const VideoControls = () => {
  return (
    <View className="flex-row justify-center items-center p-4 bg-card rounded-lg m-4">
      <CameraButton />
      <MicrophoneButton />
    </View>
  );
};
