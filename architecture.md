# Weeb Messenger Architecture

```mermaid
graph TD
    A[User] --> B[Calculator Interface]
    A --> C[Registration/Login]
    B --> D[PIN Verification]
    C --> E[Supabase Auth]
    D --> F[Chat Interface]
    E --> F
    F --> G[User List]
    F --> H[Message Area]
    F --> I[Message Input]
    G --> J[Supabase Database]
    H --> J
    I --> J
    J --> K[Real-time Updates]
    K --> F
```

## Components

1. **Calculator Interface**
   - Initial screen users see
   - Functional calculator with basic operations
   - PIN entry for authentication

2. **Authentication System**
   - Registration with email/password and PIN
   - Login with email/password
   - PIN verification for quick access

3. **Chat Interface**
   - User list with online/offline status
   - Message display area with sent/received indicators
   - Message input with send functionality

4. **Backend Services**
   - Supabase for authentication
   - Supabase for real-time database
   - User and message storage

5. **Real-time Features**
   - Instant message delivery
   - User presence updates
   - Message status indicators (sent/seen)