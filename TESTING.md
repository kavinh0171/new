# Testing Plan for Weeb Messenger

## 1. Calculator Functionality

### Test Cases:
- [ ] Basic arithmetic operations (addition, subtraction, multiplication, division)
- [ ] Display updates correctly with each button press
- [ ] Clear button resets the display
- [ ] Equals button calculates the result correctly

### Expected Results:
- Calculator performs all basic operations correctly
- Display shows inputs and results accurately
- Clear button resets the calculator state
- Equals button produces correct results

## 2. User Authentication

### Test Cases:
- [ ] User registration with valid credentials
- [ ] User registration with invalid credentials (duplicate email, missing fields)
- [ ] User login with correct credentials
- [ ] User login with incorrect credentials
- [ ] PIN verification for existing users
- [ ] Session persistence after page refresh

### Expected Results:
- New users can register successfully
- Duplicate emails are rejected
- Valid login credentials grant access
- Invalid credentials are rejected
- Correct PIN unlocks the chat interface
- User session persists across page reloads

## 3. User Interface

### Test Cases:
- [ ] Dark mode theme is applied consistently
- [ ] Responsive design works on mobile devices
- [ ] Navigation between calculator and chat screens
- [ ] User list displays correctly
- [ ] Chat window layout is correct

### Expected Results:
- All UI elements use the dark color scheme
- Layout adapts to different screen sizes
- Smooth transitions between screens
- User list shows all registered users except self
- Chat window displays properly with all components

## 4. Chat Functionality

### Test Cases:
- [ ] Sending messages
- [ ] Receiving messages
- [ ] Message timestamps
- [ ] Message status indicators (sent/seen)
- [ ] Online/offline user status
- [ ] Real-time message updates

### Expected Results:
- Messages are sent and stored correctly
- Received messages display in the chat
- Timestamps show correct time information
- Status indicators update appropriately
- User status changes are reflected in the UI
- New messages appear in real-time without refresh

## 5. Database Operations

### Test Cases:
- [ ] User data stored correctly in database
- [ ] Message data stored correctly in database
- [ ] User status updates in database
- [ ] Data retrieval from database

### Expected Results:
- All user information is stored accurately
- Messages are saved with correct metadata
- User status changes are persisted
- Data is retrieved correctly for display

## 6. Error Handling

### Test Cases:
- [ ] Network errors during authentication
- [ ] Database connection issues
- [ ] Invalid PIN entries
- [ ] Empty message submissions

### Expected Results:
- Appropriate error messages are displayed
- Application remains functional after errors
- Invalid inputs are handled gracefully
- Empty messages are rejected

## 7. Security

### Test Cases:
- [ ] User can only see their own messages
- [ ] User cannot access other user's data
- [ ] PIN is properly validated
- [ ] Passwords are securely handled

### Expected Results:
- Data isolation is maintained between users
- Unauthorized access is prevented
- PIN verification works correctly
- Passwords are not exposed in client-side code

## 8. Performance

### Test Cases:
- [ ] App loads within reasonable time
- [ ] Messages send and receive quickly
- [ ] UI remains responsive during operations
- [ ] Memory usage is reasonable

### Expected Results:
- Fast initial load time
- Minimal latency in message transmission
- Smooth UI interactions
- Efficient resource usage