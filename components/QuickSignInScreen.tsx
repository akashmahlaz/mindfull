import { Card, CardContent } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { H1, H2, P } from '@/components/ui/typography';
import { SignedIn, SignedOut, useSignIn, useUser } from '@clerk/clerk-expo';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function QuickSignInScreen() {
  const { signIn, setActive, isLoaded } = useSignIn();
  const { user } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async () => {
    if (!isLoaded) return;

    try {
      setIsLoading(true);
      
      const result = await signIn.create({
        identifier: email,
        password,
      });

      if (result.status === 'complete') {
        await setActive({ session: result.createdSessionId });
        Alert.alert('Success!', 'Signed in successfully');
        router.replace('/(tabs)');
      } else {
        Alert.alert('Error', 'Sign in incomplete');
      }
    } catch (err: any) {
      Alert.alert('Sign In Error', err.message || 'Failed to sign in');
    } finally {
      setIsLoading(false);
    }
  };

  const createTestAccount = async () => {
    Alert.alert(
      'Test Account Info',
      'For testing, you can:\n\n1. Create an account at:\nhttps://accounts.dev/sign-up\n\n2. Or use demo credentials:\nEmail: test@example.com\nPassword: testpass123\n\n(Note: Demo may not work, create real account)',
      [{ text: 'OK' }]
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="px-6 pt-8">
        <H1 className="mb-6">Quick Sign In Test</H1>

        <SignedOut>
          <Card className="mb-6">
            <CardContent className="p-6">
              <H2 className="mb-4">🔓 Sign In Required</H2>
              <P className="mb-4">Please sign in to test the video calling features.</P>
              
              <View className="space-y-4">
                <TextInput
                  className="border border-border rounded-lg p-3 text-foreground bg-background"
                  placeholder="Email"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
                
                <TextInput
                  className="border border-border rounded-lg p-3 text-foreground bg-background"
                  placeholder="Password"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                />
                
                <TouchableOpacity
                  className={`rounded-lg p-3 ${isLoading ? 'bg-muted' : 'bg-primary'}`}
                  onPress={handleSignIn}
                  disabled={isLoading || !email || !password}
                >
                  <Text className={`text-center font-medium ${isLoading ? 'text-muted-foreground' : 'text-primary-foreground'}`}>
                    {isLoading ? 'Signing In...' : 'Sign In'}
                  </Text>
                </TouchableOpacity>
                
                <TouchableOpacity
                  className="bg-secondary rounded-lg p-3"
                  onPress={createTestAccount}
                >
                  <Text className="text-secondary-foreground text-center font-medium">
                    Need an Account? Get Test Info
                  </Text>
                </TouchableOpacity>
              </View>
            </CardContent>
          </Card>
        </SignedOut>

        <SignedIn>
          <Card className="mb-6">
            <CardContent className="p-6">
              <H2 className="mb-4 text-green-600">✅ Signed In Successfully!</H2>
              <P className="mb-4">Welcome, {user?.fullName || user?.emailAddresses[0]?.emailAddress}!</P>
              
              <View className="space-y-2 mb-4">
                <Text><Text className="font-semibold">User ID:</Text> {user?.id}</Text>
                <Text><Text className="font-semibold">Email:</Text> {user?.emailAddresses[0]?.emailAddress}</Text>
                <Text><Text className="font-semibold">Name:</Text> {user?.fullName || 'Not set'}</Text>
              </View>
              
              <TouchableOpacity
                className="bg-primary rounded-lg p-3"
                onPress={() => router.push('/(tabs)/video')}
              >
                <Text className="text-primary-foreground text-center font-medium">
                  Go to Video Calling →
                </Text>
              </TouchableOpacity>
            </CardContent>
          </Card>
        </SignedIn>

        {/* Environment Debug */}
        <Card>
          <CardContent className="p-6">
            <H2 className="mb-4">🔧 Debug Info</H2>
            <View className="space-y-2">
              <Text className="text-sm">
                <Text className="font-semibold">Clerk Key:</Text> {process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY ? 'Set' : 'Missing'}
              </Text>
              <Text className="text-sm">
                <Text className="font-semibold">Clerk Loaded:</Text> {isLoaded ? 'Yes' : 'No'}
              </Text>
              <Text className="text-sm">
                <Text className="font-semibold">User State:</Text> {user ? 'Authenticated' : 'Not authenticated'}
              </Text>
            </View>
          </CardContent>
        </Card>
      </View>
    </SafeAreaView>
  );
}
