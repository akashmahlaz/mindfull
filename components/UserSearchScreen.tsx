import { Card, CardContent } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { H2, H3, P } from '@/components/ui/typography';
import { useApiService } from '@/lib/api';
import {
    Call,
    useStreamVideoClient
} from '@stream-io/video-react-native-sdk';
import React, { useEffect, useState } from 'react';
import { Alert, FlatList, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
  firstName?: string;
  lastName?: string;
}

interface UserSearchScreenProps {
  onCallCreated?: (call: Call) => void;
}

export default function UserSearchScreen({ onCallCreated }: UserSearchScreenProps) {
  const apiService = useApiService();
  const client = useStreamVideoClient();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isCreatingCall, setIsCreatingCall] = useState<string | null>(null);

  // Debounced search effect
  useEffect(() => {
    if (searchQuery.trim().length < 2) {
      setSearchResults([]);
      return;
    }

    const timeoutId = setTimeout(() => {
      performSearch(searchQuery);
    }, 300); // 300ms debounce

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const performSearch = async (query: string) => {
    if (!query.trim()) return;

    try {
      setIsSearching(true);
      console.log('🔍 Searching for users:', query);
      
      const users = await apiService.searchUsers(query);
      setSearchResults(users);
      
      console.log(`✅ Found ${users.length} users`);
    } catch (error) {
      console.error('❌ Search error:', error);
      Alert.alert('Search Error', 'Failed to search for users. Please try again.');
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const startCallWithUser = async (targetUser: User) => {
    if (!client) {
      Alert.alert('Error', 'Video client not ready');
      return;
    }

    try {
      setIsCreatingCall(targetUser.id);
      
      console.log('🔄 Creating call with user:', targetUser.name);
      
      // Create call using backend API
      const { callId } = await apiService.createCall(targetUser.id);
      
      // Get the call instance from Stream
      const newCall = client.call('default', callId);
      
      // Join the call
      await newCall.join({ create: true });
      
      console.log('✅ Call created and joined successfully');
      Alert.alert('Success', `Calling ${targetUser.name}...`);
      
      // Notify parent component
      if (onCallCreated) {
        onCallCreated(newCall);
      }
      
    } catch (error) {
      console.error('❌ Failed to start call:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      Alert.alert('Error', `Failed to call ${targetUser.name}: ${errorMessage}`);
    } finally {
      setIsCreatingCall(null);
    }
  };

  const renderUserItem = ({ item }: { item: User }) => (
    <Card className="mb-3">
      <CardContent className="p-4">
        <View className="flex-row items-center justify-between">
          <View className="flex-1">
            <Text className="font-semibold text-lg">{item.name}</Text>
            <Text className="text-muted-foreground">{item.email}</Text>
            {item.firstName && item.lastName && (
              <Text className="text-sm text-muted-foreground mt-1">
                {item.firstName} {item.lastName}
              </Text>
            )}
          </View>
          
          <TouchableOpacity
            className={`px-4 py-2 rounded-lg ${
              isCreatingCall === item.id ? 'bg-muted' : 'bg-primary'
            }`}
            onPress={() => startCallWithUser(item)}
            disabled={isCreatingCall === item.id}
          >
            <Text className={`font-medium ${
              isCreatingCall === item.id ? 'text-muted-foreground' : 'text-primary-foreground'
            }`}>
              {isCreatingCall === item.id ? 'Calling...' : 'Call'}
            </Text>
          </TouchableOpacity>
        </View>
      </CardContent>
    </Card>
  );

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="px-6 pt-8 flex-1">
        <H2 className="mb-6">Find People to Call</H2>
        
        {/* Search Input */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <H3 className="mb-4">Search Users</H3>
            <TextInput
              className="border border-border rounded-lg p-3 text-foreground bg-background"
              placeholder="Search by name or email..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCapitalize="none"
              autoCorrect={false}
            />
            {isSearching && (
              <Text className="text-sm text-muted-foreground mt-2">
                Searching...
              </Text>
            )}
          </CardContent>
        </Card>

        {/* Search Results */}
        {searchQuery.trim().length >= 2 && (
          <View className="flex-1">
            <H3 className="mb-4">
              {searchResults.length > 0 
                ? `Found ${searchResults.length} user${searchResults.length !== 1 ? 's' : ''}`
                : !isSearching ? 'No users found' : 'Searching...'
              }
            </H3>
            
            {searchResults.length > 0 ? (
              <FlatList
                data={searchResults}
                renderItem={renderUserItem}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 20 }}
              />
            ) : !isSearching && searchQuery.trim().length >= 2 ? (
              <Card>
                <CardContent className="p-6">
                  <Text className="text-center text-muted-foreground">
                    No users found matching "{searchQuery}"
                  </Text>
                  <P className="text-center text-sm text-muted-foreground mt-2">
                    Try searching with a different name or email
                  </P>
                </CardContent>
              </Card>
            ) : null}
          </View>
        )}

        {/* Instructions */}
        {searchQuery.trim().length < 2 && (
          <Card>
            <CardContent className="p-6">
              <H3 className="mb-3">How to find users</H3>
              <P className="text-muted-foreground mb-3">
                Start typing a name or email address to search for users you can call.
              </P>
              <P className="text-sm text-muted-foreground">
                • Type at least 2 characters to start searching
              </P>
              <P className="text-sm text-muted-foreground">
                • Search by first name, last name, or email
              </P>
              <P className="text-sm text-muted-foreground">
                • Tap "Call" to start a video call with any user
              </P>
            </CardContent>
          </Card>
        )}
      </View>
    </SafeAreaView>
  );
}
