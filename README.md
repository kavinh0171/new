# Weeb Messenger - Hidden Calculator Chat App

A mobile-first web application that combines a Facebook Messenger-like interface with a hidden calculator login screen. Built with HTML, CSS, JavaScript, and Supabase.

## Features

- **Hidden Calculator Login**: Users enter their PIN in a functional calculator to unlock the app
- **User Authentication**: Register and login with email/password
- **Real-time Chat**: Send and receive messages in real-time
- **User Presence**: See when other users are online/offline
- **Dark Mode**: Sleek dark theme optimized for mobile devices
- **Responsive Design**: Works on all device sizes

## Tech Stack

- **Frontend**: HTML, CSS, JavaScript (Vanilla)
- **Backend**: Supabase (Authentication & Realtime Database)
- **Deployment**: Vercel

## Setup Instructions

### 1. Supabase Setup

1. Create a new project at [Supabase](https://supabase.io/)
2. The project is already configured with your Supabase credentials:
   - Project URL: https://hhpasqjzkmzsdvcftexw.supabase.co
   - Anon Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhocGFzcWp6a216c2R2Y2Z0ZXh3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExMzY0NTgsImV4cCI6MjA3NjcxMjQ1OH0.FrtDYE0CmZbDDH9MavO86DbiUU-W3hGnWnh6XBS4gwg

### 2. Database Setup

1. In your Supabase project, go to the SQL editor
2. Run the SQL commands from `sqle.sql` to create the tables and set up RLS
3. Alternatively, you can copy and paste the SQL commands from the SETUP_INSTRUCTIONS.md file

### 3. Authentication Setup

1. In Supabase, go to Authentication > Settings
2. Disable "Enable email confirmations" for demo purposes (optional)
3. Set up redirect URLs if needed

### 4. Local Development

1. Clone this repository
2. Open `index.html` in your browser
3. Or serve with a local server:
   ```bash
   npx serve
   ```

### 5. Deployment to Vercel

1. Push your code to GitHub
2. Create a new project in Vercel
3. Connect your GitHub repository
4. Deploy!

## How to Use

1. When you first open the app, you'll see a calculator interface
2. You can use the calculator normally for calculations
3. To log in, enter your PIN (4-6 digits) and press `=`
4. Alternatively, use the Register/Login buttons in the top navigation

### Registration

1. Click "Register" in the top navigation
2. Fill in your:
   - Username
   - Email
   - Password
   - PIN (4-6 digits for calculator login)
3. Submit the form
4. You'll be automatically logged in

### Chatting

1. After login, you'll see the chat interface
2. The left panel shows all registered users
3. Click on a user to start chatting
4. Type your message in the input box at the bottom
5. Press Enter or click the send button to send

## Database Structure

### Users Table
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    pin TEXT NOT NULL,
    status TEXT DEFAULT 'offline',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Messages Table
```sql
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sender_id UUID REFERENCES users(id) ON DELETE CASCADE,
    receiver_id UUID REFERENCES users(id) ON DELETE CASCADE,
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    seen BOOLEAN DEFAULT FALSE
);
```

## Security Considerations

For production use, consider these improvements:
- Hash PINs before storing in the database
- Implement proper email verification
- Add rate limiting for login attempts
- Use environment variables for API keys
- Implement proper session management

## Customization

You can customize the look and feel by modifying:
- `style.css` for colors, fonts, and layouts
- `index.html` for structural changes
- `app.js` for functionality changes

## License

This project is open source and available under the MIT License.