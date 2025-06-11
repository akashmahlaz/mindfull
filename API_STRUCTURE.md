/**
 * MINDFULL BACKEND API STRUCTURE
 * 
 * Your Next.js backend serves both:
 * - 📱 Mobile App (React Native/Expo)
 * - 🌐 Website (Next.js pages)
 */

// AUTHENTICATION APIS
/api/auth/
├── /stream/token          ✅ (Already built) - Generate Stream tokens
├── /verify               🔄 - Verify Clerk tokens
└── /refresh              🔄 - Refresh expired tokens

// USER MANAGEMENT APIS
/api/users/
├── /profile              🔄 - Get/update user profile
├── /search               🔄 - Search users by name/email
├── /contacts             🔄 - Manage user contacts/friends
├── /preferences          🔄 - User app preferences
└── /analytics            🔄 - User activity analytics

// VIDEO CALLING APIS
/api/calls/
├── /create               🔄 - Create new video call
├── /join                 🔄 - Join existing call
├── /history              🔄 - Get call history
├── /invite               🔄 - Send call invitations
└── /end                  🔄 - End active call

// MINDFULNESS CONTENT APIS
/api/content/
├── /meditations          🔄 - Get meditation sessions
├── /journal              🔄 - Journal entry CRUD
├── /progress             🔄 - Track user progress
├── /goals                🔄 - Set and track goals
└── /achievements         🔄 - User badges/rewards

// NOTIFICATIONS APIS
/api/notifications/
├── /push                 🔄 - Send push notifications
├── /preferences          🔄 - Notification settings
└── /history              🔄 - Notification history

// ADMIN APIS (Website only)
/api/admin/
├── /users                🔄 - Manage all users
├── /analytics            🔄 - System analytics
├── /content              🔄 - Manage app content
└── /support              🔄 - Handle support tickets

// WEBHOOKS
/api/webhooks/
├── /clerk                ✅ (Already built) - Clerk user events
├── /stream               🔄 - Stream call events
└── /payments             🔄 - Subscription events
