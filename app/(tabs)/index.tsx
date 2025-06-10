import { SignOutButton } from '@/components/SignOutButton';
import { Card, CardContent } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { H1, H2, H3, Muted, P } from '@/components/ui/typography';
import { SignedIn, SignedOut, useUser } from '@clerk/clerk-expo';
import { Link } from 'expo-router';
import { Dimensions, ScrollView, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

export default function Page() {
  const { user } = useUser()

  const HomeScreen = () => (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView 
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {/* Header Section */}
        <View className="px-6 pt-8 pb-6">
          <H1 className="mb-2">
            Welcome to Mindfull
          </H1>
          <P className="text-lg text-muted-foreground leading-6">
            Your journey to mindfulness and mental wellness starts here
          </P>
          {user && (
            <Text className="mt-2 text-sm text-muted-foreground">
              Hello, {user.emailAddresses[0].emailAddress}
            </Text>
          )}
        </View>

        {/* Hero Section */}
        <Card className="mx-6 mb-8 bg-primary border-primary shadow-lg">
          <CardContent className="p-6">
            <H2 className="text-primary-foreground mb-3">
              Start Your Day Mindfully
            </H2>
            <P className="text-primary-foreground/80 leading-5 mb-4">
              Take a moment to breathe and center yourself
            </P>
            <TouchableOpacity className="bg-white/20 rounded-xl p-4 active:bg-white/30">
              <Text className="text-primary-foreground text-center font-medium">
                Begin Meditation
              </Text>
            </TouchableOpacity>
          </CardContent>
        </Card>

        {/* Quick Actions Grid */}
        <View className="px-6 mb-8">
          <H3 className="mb-4">
            Quick Actions
          </H3>
          <View className="flex-row flex-wrap justify-between">
            {/* Action Card 1 */}
            <Card className="w-[48%] mb-4 shadow-sm">
              <CardContent className="p-4">
                <View className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full items-center justify-center mb-3">
                  <Text className="text-green-600 dark:text-green-400 text-xl">🧘</Text>
                </View>
                <Text className="font-semibold mb-1">Meditate</Text>
                <Muted className="text-sm">5-20 min sessions</Muted>
              </CardContent>
            </Card>

            {/* Action Card 2 */}
            <Card className="w-[48%] mb-4 shadow-sm">
              <CardContent className="p-4">
                <View className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-full items-center justify-center mb-3">
                  <Text className="text-purple-600 dark:text-purple-400 text-xl">📝</Text>
                </View>
                <Text className="font-semibold mb-1">Journal</Text>
                <Muted className="text-sm">Reflect & write</Muted>
              </CardContent>
            </Card>

            {/* Action Card 3 */}
            <Card className="w-[48%] mb-4 shadow-sm">
              <CardContent className="p-4">
                <View className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-full items-center justify-center mb-3">
                  <Text className="text-orange-600 dark:text-orange-400 text-xl">🎵</Text>
                </View>
                <Text className="font-semibold mb-1">Sounds</Text>
                <Muted className="text-sm">Relaxing music</Muted>
              </CardContent>
            </Card>

            {/* Action Card 4 */}
            <Card className="w-[48%] mb-4 shadow-sm">
              <CardContent className="p-4">
                <View className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full items-center justify-center mb-3">
                  <Text className="text-blue-600 dark:text-blue-400 text-xl">📊</Text>
                </View>
                <Text className="font-semibold mb-1">Progress</Text>
                <Muted className="text-sm">Track goals</Muted>
              </CardContent>
            </Card>

            {/* Action Card 5 - Video Call */}
            <Link href="/(tabs)/video" asChild>
              <TouchableOpacity>
                <Card className="w-[48%] mb-4 shadow-sm">
                  <CardContent className="p-4">
                    <View className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-full items-center justify-center mb-3">
                      <Text className="text-red-600 dark:text-red-400 text-xl">📹</Text>
                    </View>
                    <Text className="font-semibold mb-1">Video Call</Text>
                    <Muted className="text-sm">Connect with others</Muted>
                  </CardContent>
                </Card>
              </TouchableOpacity>
            </Link>
          </View>
        </View>

        {/* Daily Quote Section */}
        <Card className="mx-6 mb-8 bg-secondary border-border">
          <CardContent className="p-6">
            <Text className="text-sm text-primary font-medium mb-2 uppercase tracking-wider">
              Daily Inspiration
            </Text>
            <Text className="text-lg font-medium leading-6 mb-3">
              "The present moment is the only time over which we have dominion."
            </Text>
            <Muted className="text-sm">
              — Thích Nhất Hạnh
            </Muted>
          </CardContent>
        </Card>

        {/* Stats Section */}
        <View className="px-6 mb-8">
          <H3 className="mb-4">
            Your Progress
          </H3>
          <Card>
            <CardContent className="p-6">
              <View className="flex-row justify-between items-center mb-4">
                <View className="items-center">
                  <Text className="text-2xl font-bold text-blue-600">7</Text>
                  <Muted className="text-sm">Day Streak</Muted>
                </View>
                <View className="items-center">
                  <Text className="text-2xl font-bold text-green-600">42</Text>
                  <Muted className="text-sm">Minutes Today</Muted>
                </View>
                <View className="items-center">
                  <Text className="text-2xl font-bold text-purple-600">156</Text>
                  <Muted className="text-sm">Total Sessions</Muted>
                </View>
              </View>
              <View className="bg-muted rounded-full h-2">
                <View className="bg-primary rounded-full h-2 w-3/4"></View>
              </View>
              <Muted className="text-sm mt-2">
                75% of weekly goal completed
              </Muted>
            </CardContent>
          </Card>
        </View>

        {/* Sign Out Section */}
        <View className="px-6">
          <SignOutButton />
        </View>
      </ScrollView>
    </SafeAreaView>
  );

  const AuthScreen = () => (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 justify-center items-center px-6">
        <H1 className="mb-4 text-center">Welcome to Mindfull</H1>
        <P className="text-center text-muted-foreground mb-8">
          Your journey to mindfulness and mental wellness starts here
        </P>
        
        <View className="w-full max-w-sm">
          <Link href="/(auth)/sign-in" asChild>
            <TouchableOpacity className="bg-primary rounded-xl p-4 mb-4">
              <Text className="text-primary-foreground text-center font-medium">
                Sign In
              </Text>
            </TouchableOpacity>
          </Link>
          
          <Link href="/(auth)/sign-up" asChild>
            <TouchableOpacity className="bg-secondary rounded-xl p-4">
              <Text className="text-secondary-foreground text-center font-medium">
                Sign Up
              </Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    </SafeAreaView>
  );

  return (
    <>
      <SignedIn>
        <HomeScreen />
      </SignedIn>
      <SignedOut>
        <AuthScreen />
      </SignedOut>
    </>
  )
}