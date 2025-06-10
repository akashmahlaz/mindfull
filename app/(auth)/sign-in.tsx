import React, { useState, useCallback, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Platform, ActivityIndicator } from 'react-native';
import { useSignIn, useSSO } from '@clerk/clerk-expo';
import { Link, useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import * as AuthSession from 'expo-auth-session';
import { MaterialIcons, FontAwesome } from '@expo/vector-icons';

// Handle browser warmup for OAuth flows
WebBrowser.maybeCompleteAuthSession();

export const useWarmUpBrowser = () => {
  useEffect(() => {
    void WebBrowser.warmUpAsync();
    return () => {
      void WebBrowser.coolDownAsync();
    };
  }, []);
};

export default function UnifiedAuthScreen() {
  useWarmUpBrowser();
  const { startSSOFlow } = useSSO();
  const { signIn, setActive, isLoaded } = useSignIn();
  const router = useRouter();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleOAuthSignIn = useCallback(async (strategy: 'oauth_google' | 'oauth_apple') => {
    setIsLoading(true);
    setError('');
    
    try {
      const redirectUrl = AuthSession.makeRedirectUri({
        useProxy: true,
      });

      const { createdSessionId } = await startSSOFlow({
        strategy,
        redirectUrl,
      });

      if (createdSessionId) {
        await setActive({ session: createdSessionId });
        router.replace('/');
      }
    } catch (err: any) {
      console.error(JSON.stringify(err, null, 2));
      setError(err.errors?.[0]?.message || `Failed to sign in with ${strategy.split('_')[1]}`);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleEmailSignIn = useCallback(async () => {
    if (!isLoaded) return;
    
    setIsLoading(true);
    setError('');
    
    try {
      const result = await signIn.create({
        identifier: email,
        password,
      });

      if (result.status === 'complete') {
        await setActive({ session: result.createdSessionId });
        router.replace('/');
      } else {
        setError('Sign in process not complete');
      }
    } catch (err: any) {
      console.error(JSON.stringify(err, null, 2));
      setError(err.errors?.[0]?.message || 'Sign in failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  }, [isLoaded, email, password]);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  return (
    <View >
      <Text >Welcome Back</Text>
      <Text >Sign in to continue</Text>
      
      {/* Email Input */}
      <View >
        <MaterialIcons name="email" size={20} color="#777"  />
        <TextInput
          
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          placeholder="Email address"
          placeholderTextColor="#999"
          value={email}
          onChangeText={setEmail}
        />
      </View>
      
      {/* Password Input */}
      <View >
        <MaterialIcons name="lock" size={20} color="#777" />
        <TextInput
          
          placeholder="Password"
          placeholderTextColor="#999"
          secureTextEntry={!isPasswordVisible}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={togglePasswordVisibility} >
          <MaterialIcons 
            name={isPasswordVisible ? "visibility" : "visibility-off"} 
            size={20} 
            color="#777" 
          />
        </TouchableOpacity>
      </View>
      
      {/* Forgot Password Link */}
      <TouchableOpacity >
        <Text >Forgot Password?</Text>
      </TouchableOpacity>
      
      {/* Error Message */}
      {error ? <Text >{error}</Text> : null}
      
      {/* Sign In Button */}
      <TouchableOpacity 
        
        onPress={handleEmailSignIn}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text >Sign In</Text>
        )}
      </TouchableOpacity>
      
      {/* Divider */}
      <View >
        <View  />
        <Text >or continue with</Text>
        <View  />
      </View>
      
      {/* OAuth Buttons */}
      <View >
        <TouchableOpacity 
          
          onPress={() => handleOAuthSignIn('oauth_google')}
          disabled={isLoading}
        >
          <FontAwesome name="google" size={20} color="#fff" />
          <Text >Google</Text>
        </TouchableOpacity>
        
        {Platform.OS === 'ios' && (
          <TouchableOpacity 
            
            onPress={() => handleOAuthSignIn('oauth_apple')}
            disabled={isLoading}
          >
            <FontAwesome name="apple" size={20} color="#fff" />
            <Text >Apple</Text>
          </TouchableOpacity>
        )}
      </View>
      
      {/* Sign Up Link */}
      <View >
        <Text >Don't have an account?</Text>
        <Link href="/sign-up" asChild>
          <TouchableOpacity>
            <Text > Sign Up</Text>
          </TouchableOpacity>
        </Link>
      </View>
    </View>
  );
}

