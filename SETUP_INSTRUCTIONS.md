# Setup Instructions for Weeb Messenger

## Supabase Configuration

You've already provided your Supabase credentials, which I've updated in the [app.js](file://c:\Users\arhan\Desktop\New%20folder\app.js) file:
- Project URL: https://hhpasqjzkmzsdvcftexw.supabase.co
- Anon Public Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhocGFzcWp6a216c2R2Y2Z0ZXh3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExMzY0NTgsImV4cCI6MjA3NjcxMjQ1OH0.FrtDYE0CmZbDDH9MavO86DbiUU-W3hGnWnh6XBS4gwg

## Database Setup

To set up the database tables, please follow these steps:

1. Go to your Supabase project dashboard
2. Navigate to the SQL Editor
3. Run the following SQL commands:

```sql
-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    pin TEXT NOT NULL,
    status TEXT DEFAULT 'offline',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create messages table
CREATE TABLE IF NOT EXISTS messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sender_id UUID REFERENCES users(id) ON DELETE CASCADE,
    receiver_id UUID REFERENCES users(id) ON DELETE CASCADE,
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    seen BOOLEAN DEFAULT FALSE
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_messages_sender_id ON messages(sender_id);
CREATE INDEX IF NOT EXISTS idx_messages_receiver_id ON messages(receiver_id);
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON messages(created_at);

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Create policies for users table
CREATE POLICY "Users are viewable by everyone" ON users
    FOR SELECT USING (true);

CREATE POLICY "Users can insert their own profile" ON users
    FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON users
    FOR UPDATE USING (auth.uid() = id);

-- Create policies for messages table
CREATE POLICY "Users can view their own messages" ON messages
    FOR SELECT USING (sender_id = auth.uid() OR receiver_id = auth.uid());

CREATE POLICY "Users can insert their own messages" ON messages
    FOR INSERT WITH CHECK (sender_id = auth.uid());

CREATE POLICY "Users can update their own messages" ON messages
    FOR UPDATE USING (sender_id = auth.uid());

-- Set up Realtime
BEGIN;
    DROP PUBLICATION IF EXISTS supabase_realtime;
    CREATE PUBLICATION supabase_realtime;
COMMIT;

ALTER PUBLICATION supabase_realtime ADD TABLE messages;
ALTER PUBLICATION supabase_realtime ADD TABLE users;
```

## Authentication Setup

1. In your Supabase dashboard, go to Authentication > Settings
2. You may want to configure:
   - Email confirmations (optional for demo purposes)
   - Password policies
   - Rate limiting

## Testing the Application

1. Open [index.html](file://c:\Users\arhan\Desktop\New%20folder\index.html) in your browser
2. Try registering a new user:
   - Click "Register" in the top navigation
   - Fill in the registration form (remember your PIN!)
   - Submit the form
3. After registration, you'll be automatically logged in
4. Try the calculator PIN login:
   - Log out
   - Enter your PIN in the calculator
   - Press "=" to unlock the chat interface

## Deployment to Vercel

1. Push your code to a GitHub repository
2. Create a new project in Vercel
3. Connect your GitHub repository
4. Deploy!

The application should now be fully functional with your Supabase project.