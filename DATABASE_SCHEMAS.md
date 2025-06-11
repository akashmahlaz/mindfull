/**
 * MONGODB SCHEMAS FOR MULTI-PLATFORM MINDFULL APP
 */

// USERS COLLECTION
{
  _id: ObjectId,
  clerkId: "user_abc123",                    // From Clerk
  
  // Basic Info
  email: "john@example.com",
  firstName: "John",
  lastName: "Doe",
  photo: "https://clerk-avatar.com/...",
  
  // Platform Usage
  platforms: {
    mobile: {
      deviceId: "expo-device-123",
      lastActive: ISODate("2025-01-20"),
      appVersion: "1.0.0",
      pushToken: "expo-push-token-abc"
    },
    web: {
      lastActive: ISODate("2025-01-20"),
      browser: "Chrome",
      ipAddress: "192.168.1.1"
    }
  },
  
  // Mindfulness Data
  mindfulness: {
    totalSessions: 25,
    totalMinutes: 1200,
    currentStreak: 7,
    longestStreak: 15,
    favoriteActivities: ["breathing", "meditation"],
    level: "beginner", // beginner, intermediate, advanced
    achievements: ["first_session", "week_streak", "month_active"]
  },
  
  // Social Features
  social: {
    contacts: [
      {
        userId: "user_xyz789",
        relationship: "friend",
        addedAt: ISODate("2025-01-15")
      }
    ],
    groups: ["meditation_group_1", "anxiety_support"],
    privacy: {
      profileVisible: true,
      allowMessages: true,
      allowCalls: true
    }
  },
  
  // Subscription & Billing
  subscription: {
    plan: "premium", // free, basic, premium
    status: "active",
    expiresAt: ISODate("2025-12-31"),
    stripeCustomerId: "cus_stripe123"
  },
  
  timestamps: {
    createdAt: ISODate("2025-01-01"),
    updatedAt: ISODate("2025-01-20")
  }
}

// MEDITATION SESSIONS COLLECTION
{
  _id: ObjectId,
  userId: "user_abc123",
  
  // Session Details
  type: "guided_meditation", // guided_meditation, breathing, journal
  title: "Morning Mindfulness",
  duration: 600, // seconds
  category: "stress_relief",
  
  // Platform Info
  platform: "mobile", // mobile, web
  deviceInfo: {
    type: "mobile",
    os: "iOS",
    version: "17.0"
  },
  
  // Session Data
  completionRate: 100, // percentage
  rating: 5, // 1-5 stars
  notes: "Felt very relaxed after this session",
  
  timestamps: {
    startedAt: ISODate("2025-01-20T08:00:00Z"),
    completedAt: ISODate("2025-01-20T08:10:00Z"),
    createdAt: ISODate("2025-01-20T08:10:00Z")
  }
}

// VIDEO CALLS COLLECTION
{
  _id: ObjectId,
  callId: "call_abc123_xyz789",
  
  // Participants
  participants: [
    {
      userId: "user_abc123",
      role: "caller",
      joinedAt: ISODate("2025-01-20T10:00:00Z"),
      leftAt: ISODate("2025-01-20T10:15:00Z"),
      platform: "mobile"
    },
    {
      userId: "user_xyz789", 
      role: "callee",
      joinedAt: ISODate("2025-01-20T10:00:30Z"),
      leftAt: ISODate("2025-01-20T10:15:00Z"),
      platform: "web"
    }
  ],
  
  // Call Details
  type: "peer_to_peer", // peer_to_peer, group, therapy_session
  duration: 900, // seconds
  quality: "HD",
  hasVideo: true,
  hasAudio: true,
  hasScreenShare: false,
  
  // Metadata
  status: "completed", // initiated, active, completed, cancelled
  recordingUrl: null,
  
  timestamps: {
    createdAt: ISODate("2025-01-20T10:00:00Z"),
    startedAt: ISODate("2025-01-20T10:00:30Z"),
    endedAt: ISODate("2025-01-20T10:15:00Z")
  }
}

// JOURNAL ENTRIES COLLECTION
{
  _id: ObjectId,
  userId: "user_abc123",
  
  // Entry Content
  title: "Morning Reflection",
  content: "Today I feel grateful for...",
  mood: "positive", // negative, neutral, positive
  tags: ["gratitude", "morning", "reflection"],
  
  // Platform Info
  platform: "mobile",
  isPrivate: true,
  
  timestamps: {
    createdAt: ISODate("2025-01-20T09:00:00Z"),
    updatedAt: ISODate("2025-01-20T09:05:00Z")
  }
}

// NOTIFICATIONS COLLECTION
{
  _id: ObjectId,
  userId: "user_abc123",
  
  // Notification Details
  type: "call_invitation", // call_invitation, achievement, reminder
  title: "Incoming Call",
  message: "Jane is calling you",
  
  // Platform Targeting
  platforms: ["mobile"], // mobile, web, both
  
  // Delivery Status
  status: "delivered", // pending, delivered, read, failed
  deliveredAt: ISODate("2025-01-20T10:00:00Z"),
  readAt: ISODate("2025-01-20T10:00:05Z"),
  
  // Action Data
  actionData: {
    callId: "call_abc123_xyz789",
    action: "join_call"
  },
  
  timestamps: {
    createdAt: ISODate("2025-01-20T10:00:00Z")
  }
}
