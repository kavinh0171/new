# Troubleshooting Guide for Weeb Messenger

## Common Issues and Solutions

### 1. Register/Login Buttons Not Working

**Symptoms:**
- Clicking Register or Login buttons does nothing
- Modals don't appear

**Solutions:**
1. Check browser console for JavaScript errors (F12 → Console tab)
2. Verify all DOM elements are present by opening debug.html
3. Ensure JavaScript is enabled in your browser
4. Try refreshing the page to reload scripts
5. Check that the Supabase library is loading correctly

### 2. Calculator Not Working

**Symptoms:**
- Calculator buttons don't respond
- Numbers don't appear in display
- Equals button doesn't calculate

**Solutions:**
1. Open debug.html and run the calculator test
2. Check that all calculator buttons have the correct `data-value` attributes
3. Verify the calculator display element exists with ID `calc-display`
4. Check browser console for errors when clicking calculator buttons

### 3. Supabase Connection Issues

**Symptoms:**
- Authentication fails
- Unable to register new users
- Messages don't send or receive
- 403/401 errors in console
- RLS policy violation errors

**Solutions:**
1. Verify your Supabase credentials in app.js:
   - Project URL: https://hhpasqjzkmzsdvcftexw.supabase.co
   - Anon Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhocGFzcWp6a216c2R2Y2Z0ZXh3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExMzY0NTgsImV4cCI6MjA3NjcxMjQ1OH0.FrtDYE0CmZbDDH9MavO86DbiUU-W3hGnWnh6XBS4gwg
2. Ensure you've run the database setup SQL commands
3. Check that your Supabase project has Auth and Database services enabled
4. Verify network connectivity to Supabase servers
5. Check RLS policies in your Supabase dashboard
6. Open db_setup_check.html to verify database setup
7. Ensure you're not creating multiple Supabase client instances

### 4. Database Setup Issues

**Symptoms:**
- Registration fails with database errors
- User list is empty
- Messages don't appear

**Solutions:**
1. Run the SQL commands from sqle.sql in your Supabase SQL Editor
2. Verify the users and messages tables exist
3. Check that Row Level Security (RLS) policies are applied
4. Ensure the tables have the correct columns and data types
5. Open user_list_debug.html to diagnose user list issues
6. Open rls_policy_checker.html to verify RLS policies
7. Check browser console for specific RLS policy errors
8. Apply recommended policies from rls_policy_checker.html if needed

### 5. Real-time Messaging Not Working

**Symptoms:**
- Messages don't appear instantly
- Need to refresh to see new messages
- Online/offline status not updating

**Solutions:**
1. Verify you've set up the Supabase Realtime publication:
   ```sql
   BEGIN;
       DROP PUBLICATION IF EXISTS supabase_realtime;
       CREATE PUBLICATION supabase_realtime;
   COMMIT;
   ALTER PUBLICATION supabase_realtime ADD TABLE messages;
   ALTER PUBLICATION supabase_realtime ADD TABLE users;
   ```
2. Check that real-time subscriptions are properly initialized in app.js
3. Ensure your Supabase project has Realtime enabled

## Debugging Steps

### Step 1: Check Browser Console
1. Press F12 to open Developer Tools
2. Go to the Console tab
3. Look for any error messages in red
4. Note any warnings or informational messages

### Step 2: Verify DOM Elements
1. Open debug.html in your browser
2. Run all the tests
3. Check that all elements are found
4. Look for any errors in the test results

### Step 2.5: Test Script Loading
1. Open script_test.html to verify all scripts are loading
2. Open supabase_test.html to verify Supabase library is working
3. Open rls_policy_checker.html to verify RLS policies
4. Check the browser console for any script loading errors

### Step 3: Test Supabase Connection
1. Open test_supabase.html
2. Click the test button
3. Verify the connection is successful

### Step 4: Check Network Requests
1. Press F12 to open Developer Tools
2. Go to the Network tab
3. Refresh the page
4. Look for any failed requests (shown in red)
5. Check that requests to Supabase are successful

## Browser Compatibility

The application should work in all modern browsers:
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

If you're using an older browser, please update to a modern version.

## Mobile Device Issues

If you're experiencing issues on mobile devices:
1. Ensure you're using a modern mobile browser
2. Check that JavaScript is enabled
3. Verify that pop-up blockers are not interfering
4. Try using the browser's desktop mode

## Database Troubleshooting

If you're having database-related issues:
1. Verify your Supabase project is active
2. Check that you've run all SQL commands from sqle.sql
3. Ensure your database tables have the correct structure
4. Verify that RLS policies are properly configured

## User List Issues

If the user list is not showing other users:
1. Check that you have at least two registered users
2. Verify that the current user is properly authenticated
3. Check browser console for RLS policy errors
4. Ensure the users table has the correct data
5. Open user_list_debug.html to diagnose specific issues
6. Open rls_policy_checker.html to verify RLS policies
7. Verify that the loadUsers() function is being called correctly

## Mobile View Issues

If the user list is hiding the chat area on mobile:
1. Verify the toggle button is visible on mobile screens
2. Check that clicking the toggle button properly shows/hides the user list
3. Ensure the chat area is visible when the user list is hidden
4. Open mobile_test.html to test the mobile layout

## Password Field Issues

If you see errors about password field constraints:
1. Run update_users_table.sql to make the password field optional
2. Or update your users table schema to make password optional
3. Ensure the app is not trying to insert password values into the users table

## Security Considerations

If authentication is failing:
1. Check that email confirmation is configured as needed
2. Verify password requirements are met
3. Ensure you're using HTTPS (required for Supabase Auth)
4. Check that your Supabase Auth settings are correct

## Real-time Messaging Issues

If messages don't appear until you refresh the page:
1. Check that setupRealtime() is being called when the chat screen is shown
2. Verify that the Supabase realtime publication is configured correctly
3. Check browser console for JavaScript errors related to real-time subscriptions
4. Ensure that messages are being inserted with the correct sender_id and receiver_id
5. Verify that the RLS policies allow real-time updates

## Rate Limiting Issues

If you see 429 (Too Many Requests) errors:
1. Wait for the specified time period before trying again
2. Reduce the frequency of requests
3. Check Supabase dashboard for rate limiting settings
4. Implement request throttling in your application

## Performance Issues

If the application is slow or unresponsive:
1. Check your internet connection
2. Verify Supabase services are responsive
3. Clear your browser cache
4. Try using a different browser

## Getting Help

If you're still experiencing issues:
1. Take screenshots of any error messages
2. Note the steps you took before the issue occurred
3. Check the browser console for specific error messages
4. Contact support with detailed information about the problem

## Resetting the Application

If you need to reset the application:
1. Clear your browser cache and cookies for the site
2. Refresh the page
3. If issues persist, try in an incognito/private browsing window
4. As a last resort, restart your browser