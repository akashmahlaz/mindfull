import { Card, CardContent } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { H1, H2, H3, P } from '@/components/ui/typography';
import { SignedIn, SignedOut, useAuth, useUser } from '@clerk/clerk-expo';
import { Link } from 'expo-router';
import React from 'react';
import { Alert, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AuthDebugScreen() {
  const { user, isLoaded: userLoaded } = useUser();
  const { isSignedIn, isLoaded: authLoaded, signOut } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
      Alert.alert('Success', 'Signed out successfully');
    } catch (error) {
      Alert.alert('Error', 'Failed to sign out');
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="px-6 pt-8">
        <H1 className="mb-6">Authentication Debug</H1>

        {/* Authentication Status */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <H2 className="mb-4">Authentication Status</H2>
            <View className="space-y-2">
              <Text>User Loaded: {userLoaded ? '✅ Yes' : '❌ No'}</Text>
              <Text>Auth Loaded: {authLoaded ? '✅ Yes' : '❌ No'}</Text>
              <Text>Is Signed In: {isSignedIn ? '✅ Yes' : '❌ No'}</Text>
              <Text>User ID: {user?.id || 'Not available'}</Text>
              <Text>Email: {user?.emailAddresses?.[0]?.emailAddress || 'Not available'}</Text>
              <Text>Name: {user?.fullName || 'Not available'}</Text>
            </View>
          </CardContent>
        </Card>

        {/* Conditional Content */}
        <SignedIn>
          <Card className="mb-6">
            <CardContent className="p-4">
              <H2 className="mb-4 text-green-600">✅ You are signed in!</H2>
              <P className="mb-4">The video calling features should now work.</P>
              <TouchableOpacity
                className="bg-destructive rounded-lg p-3"
                onPress={handleSignOut}
              >
                <Text className="text-destructive-foreground text-center font-medium">
                  Sign Out
                </Text>
              </TouchableOpacity>
            </CardContent>
          </Card>
        </SignedIn>

        <SignedOut>
          <Card className="mb-6">
            <CardContent className="p-4">
              <H2 className="mb-4 text-red-600">❌ You are not signed in</H2>
              <P className="mb-4">Please sign in to access video calling features.</P>
              
              <View className="space-y-3">
                <Link href="/(auth)/sign-in" asChild>
                  <TouchableOpacity className="bg-primary rounded-lg p-3">
                    <Text className="text-primary-foreground text-center font-medium">
                      Go to Sign In
                    </Text>
                  </TouchableOpacity>
                </Link>
                
                <Link href="/(auth)/sign-up" asChild>
                  <TouchableOpacity className="bg-secondary rounded-lg p-3">
                    <Text className="text-secondary-foreground text-center font-medium">
                      Go to Sign Up
                    </Text>
                  </TouchableOpacity>
                </Link>
              </View>
            </CardContent>
          </Card>
        </SignedOut>

        {/* Environment Info */}
        <Card>
          <CardContent className="p-4">
            <H3 className="mb-4">Environment Info</H3>
            <Text className="text-sm">
              Clerk Key: {process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY ? '✅ Configured' : '❌ Missing'}
            </Text>
            <Text className="text-sm">
              API URL: {process.env.EXPO_PUBLIC_API_URL || 'Not set'}
            </Text>
            <Text className="text-sm">
              Stream Key: {process.env.EXPO_PUBLIC_STREAM_API_KEY ? '✅ Configured' : '❌ Missing'}
            </Text>
          </CardContent>
        </Card>
      </View>
    </SafeAreaView>
  );
}
