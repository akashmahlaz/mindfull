# 🎥 Stream Video Integration Guide for Mindfull App

## 📋 **Application Flow Overview**

### **1. User Authentication Flow**
```
User Signs In (Clerk) → Generate Stream Token → Initialize Stream Client → Ready for Video Calls
```

### **2. Video Call Flow**
```
User Joins Call → Create/Join Stream Call → Video UI Renders → Leave Call → Clean Up
```

## 🔐 **Authentication & Token System**

### **What is a Stream Token?**
- **JWT (JSON Web Token)** that authenticates users with Stream's video servers
- Contains:
  - User ID and permissions
  - Call access rights  
  - Expiration time
  - API key validation

### **Why Tokens are Required:**
- **Security**: Prevents unauthorized access to video calls
- **User Management**: Links video calls to your app's users
- **Permissions**: Controls who can create, join, or moderate calls

### **Token Generation Flow:**
```
Frontend (Clerk User) → Your Backend → Stream API → Generate Token → Return to Frontend
```

## 🏗️ **Real User Integration Architecture**

### **Current Setup (Development):**
```typescript
// Using test credentials from Stream
const client = new StreamVideoClient({
  apiKey: 'mmhfdzb5evj2',
  user: { id: 'PROXY', name: 'Test User' },
  token: 'hardcoded_test_token'
});
```

### **Production Setup (Real Users):**
```typescript
// Integrated with Clerk authentication
const client = new StreamVideoClient({
  apiKey: 'mmhfdzb5evj2',
  user: {
    id: clerkUser.id,                    // Your Clerk user ID
    name: clerkUser.fullName,            // Real user name
    image: clerkUser.imageUrl,           // Profile picture
  },
  tokenProvider: () => fetchTokenFromBackend(clerkUser.id)
});
```

## 🔄 **Integration Steps**

### **Step 1: Backend Token Generation**
Create an API endpoint that:
1. Receives Clerk user ID
2. Validates Clerk session
3. Generates Stream token for that user
4. Returns token to frontend

### **Step 2: Frontend Token Provider**
```typescript
const tokenProvider = async (userId: string) => {
  const response = await fetch('/api/generate-stream-token', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${clerkToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ userId })
  });
  
  const { token } = await response.json();
  return token;
};
```

### **Step 3: User Mapping**
```typescript
// Map Clerk user to Stream user
const streamUser = {
  id: clerkUser.id,                    // Use Clerk ID as Stream ID
  name: clerkUser.fullName,            // Display name
  image: clerkUser.imageUrl,           // Profile picture
  custom: {
    email: clerkUser.emailAddresses[0].emailAddress,
    role: 'user'
  }
};
```

## 📞 **Call Management**

### **Creating a Call:**
```typescript
const call = client.call('default', 'my-call-id');
await call.getOrCreate({
  data: {
    members: [
      { user_id: 'user1', role: 'admin' },
      { user_id: 'user2', role: 'member' }
    ]
  }
});
```

### **Joining a Call:**
```typescript
await call.join({ create: true });
```

### **Call Types:**
- **`default`**: Basic video call
- **`livestream`**: One-to-many broadcasting
- **`audio_room`**: Audio-only calls
- **Custom types**: Define your own permissions

## 🎯 **User Types & Permissions**

### **Authenticated Users (Production):**
- Real users with accounts in your app
- Full access to create/join calls
- Persistent user data and call history

### **Guest Users (Temporary):**
```typescript
const user = { 
  id: 'guest-123', 
  type: 'guest',
  name: 'John Guest'
};
```

### **Anonymous Users (Viewers):**
```typescript
const user = { 
  type: 'anonymous'
};
// Can only watch livestreams, limited functionality
```

## 🛠️ **Implementation in Your Mindfull App**

### **Current Architecture:**
```
Clerk (Auth) → Stream (Video) → React Native UI
```

### **Components Created:**
1. **`StreamVideoProvider`**: Initializes Stream client with Clerk user
2. **`VideoCallScreen`**: Main video calling interface
3. **`VideoControls`**: Camera/microphone controls
4. **`VideoUI`**: Participant display and video rendering

### **Integration Points:**
- **Home Page**: Quick access to video calls
- **Video Tab**: Dedicated video calling screen
- **User Authentication**: Seamless Clerk → Stream user mapping

## 🚀 **Next Steps for Production**

### **1. Set Up Backend:**
- Create token generation endpoint
- Implement Clerk session validation
- Add proper error handling

### **2. Update Frontend:**
- Replace test credentials with token provider
- Add proper loading states
- Implement error handling

### **3. Call Features:**
- Call scheduling
- Call recordings
- Screen sharing
- Chat during calls

### **4. User Experience:**
- Contact list for calling
- Call history
- Push notifications for incoming calls

## 🔒 **Security Considerations**

- **Never expose Stream secret** in frontend code
- **Validate Clerk tokens** before generating Stream tokens
- **Implement proper CORS** for API endpoints
- **Use HTTPS** for all token exchanges
- **Set token expiration** appropriately

## 📱 **Mobile Considerations**

- **Permissions**: Camera, microphone, notifications
- **Background handling**: Keep calls active when app backgrounded
- **Network handling**: Graceful reconnection on network changes
- **Battery optimization**: Efficient video rendering

This integration provides a seamless video calling experience where users authenticate once with Clerk and can immediately use video features without additional login steps.
