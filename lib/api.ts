/**
 * API Service Layer for Mindfull App
 * Connects React Native frontend to Next.js backend
 */

import { useAuth } from '@clerk/clerk-expo';

// Configuration - Use local API routes when no external URL provided
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || '';

class ApiService {
  private static instance: ApiService;
  private baseUrl: string;

  private constructor() {
    this.baseUrl = API_BASE_URL;
  }

  static getInstance(): ApiService {
    if (!ApiService.instance) {
      ApiService.instance = new ApiService();
    }
    return ApiService.instance;
  }

  /**
   * Get authentication headers with Clerk token
   */
  private async getAuthHeaders(): Promise<HeadersInit> {
    try {
      // Get Clerk token from hook context
      const token = await this.getClerkToken();
      return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      };
    } catch (error) {
      console.error('Failed to get auth headers:', error);
      return {
        'Content-Type': 'application/json',
      };
    }
  }

  private getClerkToken: () => Promise<string | null> = () => {
    throw new Error('Clerk token getter not initialized. Call setTokenGetter first.');
  };

  /**
   * Initialize with Clerk token getter
   */
  setTokenGetter(tokenGetter: () => Promise<string | null>) {
    this.getClerkToken = tokenGetter;
  }
  /**
   * Generate Stream token for authenticated user
   */
  async generateStreamToken(userId: string): Promise<{ token: string; user: any }> {
    try {
      const headers = await this.getAuthHeaders();
      
      const response = await fetch(`${this.baseUrl}/api/stream/token`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ userId }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to generate token: ${response.status} ${errorText}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API Error - generateStreamToken:', error);
      throw error;
    }
  }

  /**
   * Create a video call between users
   */
  async createCall(targetUserId: string): Promise<{ callId: string; call: any }> {
    try {
      const headers = await this.getAuthHeaders();
      
      const response = await fetch(`${this.baseUrl}/api/calls/create`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ targetUserId }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to create call: ${response.status} ${errorText}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API Error - createCall:', error);
      throw error;
    }
  }

  /**
   * Search for users by name or email
   */
  async searchUsers(query: string): Promise<any[]> {
    try {
      const headers = await this.getAuthHeaders();
      
      const response = await fetch(`${this.baseUrl}/api/users/search?q=${encodeURIComponent(query)}`, {
        method: 'GET',
        headers,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to search users: ${response.status} ${errorText}`);
      }

      const data = await response.json();
      return data.users || [];
    } catch (error) {
      console.error('API Error - searchUsers:', error);
      throw error;
    }
  }

  /**
   * Get user profile
   */
  async getUserProfile(userId?: string): Promise<any> {
    try {
      const headers = await this.getAuthHeaders();
      const url = userId 
        ? `${this.baseUrl}/api/users/profile?userId=${userId}`
        : `${this.baseUrl}/api/users/profile`;
      
      const response = await fetch(url, {
        method: 'GET',
        headers,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to get user profile: ${response.status} ${errorText}`);
      }

      const data = await response.json();
      return data.user;
    } catch (error) {
      console.error('API Error - getUserProfile:', error);
      throw error;
    }
  }

  /**
   * Get call history
   */
  async getCallHistory(): Promise<any[]> {
    try {
      const headers = await this.getAuthHeaders();
      
      const response = await fetch(`${this.baseUrl}/api/calls/history`, {
        method: 'GET',
        headers,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to get call history: ${response.status} ${errorText}`);
      }

      const data = await response.json();
      return data.calls || [];
    } catch (error) {
      console.error('API Error - getCallHistory:', error);
      throw error;
    }
  }

  /**
   * Sync current Clerk user to backend database
   */
  async syncUser(userData: {
    clerkId: string;
    email: string;
    firstName?: string;
    lastName?: string;
    name?: string;
    imageUrl?: string;
  }): Promise<any> {
    try {
      const headers = await this.getAuthHeaders();
      
      const response = await fetch(`${this.baseUrl}/api/users/sync`, {
        method: 'POST',
        headers,
        body: JSON.stringify(userData),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to sync user: ${response.status} ${errorText}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API Error - syncUser:', error);
      throw error;
    }
  }

  /**
   * Health check - test backend connectivity
   */
  async healthCheck(): Promise<any> {
    try {
      const response = await fetch(`${this.baseUrl}/api/health`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Health check failed: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('API Error - healthCheck:', error);
      throw error;
    }
  }
}

// Export singleton instance
export const apiService = ApiService.getInstance();

// Custom hook for API with Clerk integration
export function useApiService() {
  const { getToken } = useAuth();
  
  // Initialize API service with Clerk token getter
  React.useEffect(() => {
    apiService.setTokenGetter(async () => {
      try {
        return await getToken();
      } catch (error) {
        console.error('Failed to get Clerk token:', error);
        return null;
      }
    });
  }, [getToken]);

  return apiService;
}

// React import for useEffect
import React from 'react';
