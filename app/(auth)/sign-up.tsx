import { useSignUp, useSSO } from '@clerk/clerk-expo';
import { FontAwesome, MaterialIcons } from '@expo/vector-icons';
import * as AuthSession from 'expo-auth-session';
import { Link, useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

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

export default function SignUpScreen() {
  useWarmUpBrowser();
  const { startSSOFlow } = useSSO();
  const { isLoaded, signUp, setActive } = useSignUp();
  const router = useRouter();

  const [emailAddress, setEmailAddress] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [pendingVerification, setPendingVerification] = useState(false);
  const [code, setCode] = useState('');

  const handleOAuthSignUp = useCallback(async (strategy: 'oauth_google' | 'oauth_apple') => {
    setIsLoading(true);
    setError('');
    
    try {      const redirectUrl = AuthSession.makeRedirectUri({
        scheme: 'exp',
      });      const ssoResult = await startSSOFlow({
        strategy,
        redirectUrl,
      });      if (ssoResult?.createdSessionId && setActive) {
        await setActive({ session: ssoResult.createdSessionId });
        router.replace('/(tabs)');
      }
    } catch (err: any) {
      console.error(JSON.stringify(err, null, 2));
      setError(err.errors?.[0]?.message || `Failed to sign up with ${strategy.split('_')[1]}`);
    } finally {
      setIsLoading(false);
    }
  }, [startSSOFlow, setActive, router]);

  const handleEmailSignUp = useCallback(async () => {
    if (!isLoaded) return;
    
    setIsLoading(true);
    setError('');
    
    try {
      await signUp.create({
        emailAddress,
        password,
      });

      await signUp.prepareEmailAddressVerification({ strategy: 'email_code' });
      setPendingVerification(true);
    } catch (err: any) {
      console.error(JSON.stringify(err, null, 2));
      setError(err.errors?.[0]?.message || 'Sign up failed. Please check your information.');
    } finally {
      setIsLoading(false);
    }
  }, [isLoaded, signUp, emailAddress, password]);

  const handleVerification = useCallback(async () => {
    if (!isLoaded) return;
    
    setIsLoading(true);
    setError('');
    
    try {
      const signUpAttempt = await signUp.attemptEmailAddressVerification({
        code,
      });

      if (signUpAttempt.status === 'complete') {
        await setActive({ session: signUpAttempt.createdSessionId });
        router.replace('/(tabs)');
      } else {
        setError('Verification process not complete');
      }
    } catch (err: any) {
      console.error(JSON.stringify(err, null, 2));
      setError(err.errors?.[0]?.message || 'Verification failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [isLoaded, signUp, code, setActive, router]);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  if (pendingVerification) {    return (
      <SafeAreaView className="flex-1 bg-white dark:bg-gray-900">
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          className="flex-1"
        >
          <ScrollView 
            contentContainerStyle={{ flexGrow: 1 }}
            className="flex-1 px-6"
            showsVerticalScrollIndicator={false}
          >
            <View className="flex-1 justify-center">
              {/* Header */}
              <View className="items-center mb-8">
                <View className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full items-center justify-center mb-4">
                  <MaterialIcons name="email" size={32} color="#3B82F6" />
                </View>
                <Text className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Verify Your Email</Text>
                <Text className="text-gray-600 dark:text-gray-300 text-center leading-5">
                  We've sent a verification code to {emailAddress}
                </Text>
              </View>

              {/* Verification Code Input */}
              <View className="mb-6">                <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Verification Code</Text>
                <View className="flex-row items-center bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-4">
                  <MaterialIcons name="security" size={20} color="#6B7280" />
                  <TextInput
                    className="flex-1 ml-3 text-gray-900 dark:text-white text-base"
                    placeholder="Enter 6-digit code"
                    placeholderTextColor="#9CA3AF"
                    value={code}
                    onChangeText={setCode}
                    keyboardType="number-pad"
                    maxLength={6}
                  />
                </View>
              </View>

              {/* Error Message */}
              {error ? (                <View className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-6">
                  <Text className="text-red-800 dark:text-red-200 text-sm">{error}</Text>
                </View>
              ) : null}

              {/* Verify Button */}
              <TouchableOpacity 
                className={`rounded-xl py-4 mb-6 ${isLoading ? 'bg-gray-300 dark:bg-gray-700' : 'bg-blue-600 dark:bg-blue-500'}`}
                onPress={handleVerification}
                disabled={isLoading || !code}
              >
                {isLoading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text className="text-white text-center font-semibold text-base">Verify Email</Text>
                )}
              </TouchableOpacity>

              {/* Resend Code */}              <TouchableOpacity 
                className="items-center"
                onPress={() => signUp?.prepareEmailAddressVerification({ strategy: 'email_code' })}
              >
                <Text className="text-blue-600 dark:text-blue-400 font-medium">Didn't receive the code? Resend</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }
  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-gray-900">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView 
          contentContainerStyle={{ flexGrow: 1 }}
          className="flex-1 px-6"
          showsVerticalScrollIndicator={false}
        >
          <View className="flex-1 justify-center">
            {/* Header */}
            <View className="items-center mb-8">
              <Text className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Create Account</Text>
              <Text className="text-gray-600 dark:text-gray-300 text-center">Join us and start your mindfulness journey</Text>
            </View>
            
            {/* Email Input */}
            <View className="mb-4">
              <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email Address</Text>
              <View className="flex-row items-center bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-4">
                <MaterialIcons name="email" size={20} color="#6B7280" />
                <TextInput
                  className="flex-1 ml-3 text-gray-900 dark:text-white text-base"
                  autoCapitalize="none"
                  autoCorrect={false}
                  keyboardType="email-address"
                  placeholder="Enter your email"
                  placeholderTextColor="#9CA3AF"
                  value={emailAddress}
                  onChangeText={setEmailAddress}
                />
              </View>
            </View>
            
            {/* Password Input */}
            <View className="mb-6">
              <Text className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Password</Text>
              <View className="flex-row items-center bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-4">
                <MaterialIcons name="lock" size={20} color="#6B7280" />
                <TextInput
                  className="flex-1 ml-3 text-gray-900 dark:text-white text-base"
                  placeholder="Create a password"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry={!isPasswordVisible}
                  value={password}
                  onChangeText={setPassword}
                />
                <TouchableOpacity onPress={togglePasswordVisibility} className="ml-2">
                  <MaterialIcons 
                    name={isPasswordVisible ? "visibility" : "visibility-off"} 
                    size={20} 
                    color="#6B7280" 
                  />
                </TouchableOpacity>
              </View>
              <Text className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Password must be at least 8 characters long
              </Text>
            </View>
            
            {/* Error Message */}
            {error ? (
              <View className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4 mb-6">
                <Text className="text-red-800 dark:text-red-200 text-sm">{error}</Text>
              </View>
            ) : null}
            
            {/* Sign Up Button */}
            <TouchableOpacity 
              className={`rounded-xl py-4 mb-6 ${isLoading ? 'bg-gray-300 dark:bg-gray-700' : 'bg-blue-600 dark:bg-blue-500'}`}
              onPress={handleEmailSignUp}
              disabled={isLoading || !emailAddress || !password}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text className="text-white text-center font-semibold text-base">Create Account</Text>
              )}
            </TouchableOpacity>
            
            {/* Divider */}
            <View className="flex-row items-center mb-6">
              <View className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
              <Text className="px-4 text-gray-500 dark:text-gray-400 text-sm">or continue with</Text>
              <View className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
            </View>
            
            {/* OAuth Buttons */}
            <View className="mb-8">
              <TouchableOpacity 
                className="flex-row items-center justify-center bg-red-600 dark:bg-red-700 rounded-xl py-4 px-6 mb-3"
                onPress={() => handleOAuthSignUp('oauth_google')}
                disabled={isLoading}
              >
                <FontAwesome name="google" size={20} color="#fff" />
                <Text className="text-white font-semibold text-base ml-3">Continue with Google</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                className="flex-row items-center justify-center bg-black dark:bg-gray-800 rounded-xl py-4 px-6"
                onPress={() => handleOAuthSignUp('oauth_apple')}
                disabled={isLoading}
              >
                <FontAwesome name="apple" size={20} color="#fff" />
                <Text className="text-white font-semibold text-base ml-3">Continue with Apple</Text>
              </TouchableOpacity>
            </View>
            
            {/* Sign In Link */}
            <View className="flex-row justify-center items-center">
              <Text className="text-gray-600 dark:text-gray-300">Already have an account? </Text>
              <Link href="/(auth)/sign-in" asChild>
                <TouchableOpacity>
                  <Text className="text-blue-600 dark:text-blue-400 font-semibold">Sign In</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}