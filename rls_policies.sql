-- RLS Policies for Weeb Messenger Application

-- Enable Row Level Security (RLS) on both tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Create policies for users table
-- Allow everyone to view users (for user list)
CREATE POLICY "Users are viewable by everyone" ON users
    FOR SELECT USING (true);

-- Allow users to insert their own profile (during registration)
CREATE POLICY "Users can insert their own profile" ON users
    FOR INSERT WITH CHECK (true);

-- Allow users to update their own profile
CREATE POLICY "Users can update their own profile" ON users
    FOR UPDATE USING (id = auth.uid());

-- Allow users to delete their own profile
CREATE POLICY "Users can delete their own profile" ON users
    FOR DELETE USING (id = auth.uid());

-- Create policies for messages table
-- Allow users to view their own messages (sent or received)
CREATE POLICY "Users can view their own messages" ON messages
    FOR SELECT USING (sender_id = auth.uid() OR receiver_id = auth.uid());

-- Allow users to insert their own messages
CREATE POLICY "Users can insert their own messages" ON messages
    FOR INSERT WITH CHECK (sender_id = auth.uid());

-- Allow users to update their own messages
CREATE POLICY "Users can update their own messages" ON messages
    FOR UPDATE USING (sender_id = auth.uid());

-- Allow users to delete their own messages
CREATE POLICY "Users can delete their own messages" ON messages
    FOR DELETE USING (sender_id = auth.uid());

-- Grant necessary permissions
GRANT ALL ON TABLE users TO authenticated;
GRANT ALL ON TABLE messages TO authenticated;

-- Grant SELECT permission to anon for public user listing
GRANT SELECT ON TABLE users TO anon;

-- Enable realtime for both tables
BEGIN;
    DROP PUBLICATION IF EXISTS supabase_realtime;
    CREATE PUBLICATION supabase_realtime;
COMMIT;

ALTER PUBLICATION supabase_realtime ADD TABLE messages;
ALTER PUBLICATION supabase_realtime ADD TABLE users;