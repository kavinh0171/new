// Supabase configuration
const SUPABASE_URL = 'https://hhpasqjzkmzsdvcftexw.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhocGFzcWp6a216c2R2Y2Z0ZXh3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjExMzY0NTgsImV4cCI6MjA3NjcxMjQ1OH0.FrtDYE0CmZbDDH9MavO86DbiUU-W3hGnWnh6XBS4gwg';

// Initialize Supabase
let supabase;

// Initialize Supabase client when library is ready
let supabaseClientInitialized = false;

function initializeSupabase() {
    // Prevent multiple initializations
    if (supabaseClientInitialized) {
        console.log('Supabase client already initialized');
        return;
    }
    
    if (typeof supabase !== 'undefined' && supabase.createClient) {
        supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
        supabaseClientInitialized = true;
        console.log('Supabase client initialized successfully');
        // Check if user is already logged in
        checkUserSession();
    } else if (typeof window.supabase !== 'undefined' && window.supabase.createClient) {
        supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
        supabaseClientInitialized = true;
        console.log('Supabase client initialized successfully');
        // Check if user is already logged in
        checkUserSession();
    } else {
        console.error('Supabase library not loaded');
        // Try again after a short delay
        setTimeout(initializeSupabase, 1000);
    }
}

// Supabase initialization will be handled in the main DOMContentLoaded event

// DOM Elements
const calculatorScreen = document.getElementById('calculator-screen');
const chatScreen = document.getElementById('chat-screen');
const registerBtn = document.getElementById('register-btn');
const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');
const registerModal = document.getElementById('register-modal');
const loginModal = document.getElementById('login-modal');
const closeButtons = document.querySelectorAll('.close');
const registerForm = document.getElementById('register-form');
const loginForm = document.getElementById('login-form');
const calcDisplay = document.getElementById('calc-display');
const calcButtons = document.querySelectorAll('.calc-btn');
const clearBtn = document.getElementById('clear-btn');
const equalsBtn = document.getElementById('equals-btn');
const userList = document.getElementById('user-list');
const messagesContainer = document.getElementById('messages-container');
const messageInput = document.getElementById('message-input');
const sendMessageBtn = document.getElementById('send-message-btn');
const currentUsername = document.getElementById('current-username');
const chatUsername = document.getElementById('chat-username');
const chatUserStatus = document.getElementById('chat-user-status');

// State variables
let currentUser = null;
let currentChatUser = null;
let calculation = '';
let users = [];

// Initialize event listeners
function initializeEventListeners() {
    // Mobile user list toggle
    const toggleUserListBtn = document.getElementById('toggle-user-list');
    const userListElement = document.getElementById('user-list');
    
    if (toggleUserListBtn && userListElement) {
        toggleUserListBtn.addEventListener('click', () => {
            userListElement.classList.toggle('hidden');
        });
        
        // Hide user list when a user is selected on mobile
        const originalSelectUser = selectUser;
        selectUser = function(user) {
            // Call original function
            originalSelectUser(user);
            
            // Hide user list on mobile
            if (window.innerWidth <= 768) {
                userListElement.classList.add('hidden');
            }
        };
    }
    // Event listeners for calculator
    if (calcButtons) {
        calcButtons.forEach(button => {
            button.addEventListener('click', () => {
                const value = button.getAttribute('data-value');
                if (value !== null && value !== undefined) {
                    calculation += value;
                    if (calcDisplay) calcDisplay.value = calculation;
                }
            });
        });
    }
    
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            calculation = '';
            if (calcDisplay) calcDisplay.value = '';
        });
    }
    
    if (equalsBtn) {
        equalsBtn.addEventListener('click', () => {
            try {
                if (calculation) {
                    // Sanitize input to prevent code injection
                    const sanitizedCalculation = calculation.replace(/[^-+*/.0-9]/g, '');
                    if (sanitizedCalculation) {
                        // Use Function constructor instead of eval for better security
                        const result = new Function('return ' + sanitizedCalculation)();
                        if (calcDisplay) calcDisplay.value = result;
                        calculation = result.toString();
                        // Check if this is a PIN for login
                        checkPIN(calculation);
                    }
                }
            } catch (error) {
                if (calcDisplay) calcDisplay.value = 'Error';
                calculation = '';
            }
        });
    }
    
    // Event listeners for auth modals
    if (registerBtn) {
        registerBtn.addEventListener('click', () => {
            if (registerModal) registerModal.style.display = 'block';
        });
    }
    
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            if (loginModal) loginModal.style.display = 'block';
        });
    }
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            logout();
        });
    }
    
    if (closeButtons) {
        closeButtons.forEach(button => {
            button.addEventListener('click', () => {
                if (registerModal) registerModal.style.display = 'none';
                if (loginModal) loginModal.style.display = 'none';
            });
        });
    }
    
    // Close modals when clicking outside
    window.addEventListener('click', (event) => {
        if (registerModal && event.target === registerModal) {
            registerModal.style.display = 'none';
        }
        if (loginModal && event.target === loginModal) {
            loginModal.style.display = 'none';
        }
    });
    
    // Event listeners for auth forms
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            registerUser();
        });
    }
    
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            loginUser();
        });
    }
    
    // Event listeners for chat
    if (sendMessageBtn) {
        sendMessageBtn.addEventListener('click', sendMessage);
    }
    
    if (messageInput) {
        messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
            }
        });
    }
    
    // Set up real-time subscriptions when chat screen is shown
    if (chatScreen) {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                    if (chatScreen.classList.contains('active')) {
                        setupRealtime();
                    }
                }
            });
        });
        
        observer.observe(chatScreen, {
            attributes: true,
            attributeFilter: ['class']
        });
    }
}

// Initialize the app when DOM is loaded
let appInitialized = false;

document.addEventListener('DOMContentLoaded', () => {
    // Prevent multiple initializations
    if (appInitialized) {
        console.log('App already initialized');
        return;
    }
    
    appInitialized = true;
    
    // Initialize event listeners first
    initializeEventListeners();
    
    // Initialize Supabase client
    initializeSupabase();
});

// Check if user is already logged in
async function checkUserSession() {
    if (!supabase) {
        console.error('Supabase not initialized');
        return;
    }
    
    try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
            currentUser = user;
            await loadUserProfile(user.id);
            showChatScreen();
            loadUsers();
        } else {
            showCalculatorScreen();
        }
    } catch (error) {
        console.error('Error checking user session:', error);
        showCalculatorScreen();
    }
}

// Show calculator screen
function showCalculatorScreen() {
    calculatorScreen.classList.add('active');
    chatScreen.classList.remove('active');
}

// Show chat screen
function showChatScreen() {
    calculatorScreen.classList.remove('active');
    chatScreen.classList.add('active');
    loadUsers();
}

// Register user
async function registerUser() {
    if (!supabase) {
        console.error('Supabase not initialized');
        alert('Application not ready. Please refresh the page.');
        return;
    }
    
    const username = document.getElementById('reg-username')?.value;
    const email = document.getElementById('reg-email')?.value;
    const password = document.getElementById('reg-password')?.value;
    const pin = document.getElementById('reg-pin')?.value;
    
    // Validate inputs
    if (!username || !email || !password || !pin) {
        alert('Please fill in all fields');
        return;
    }
    
    // Validate PIN length
    if (pin.length < 4 || pin.length > 6) {
        alert('PIN must be 4-6 digits');
        return;
    }
    
    // Validate PIN is numeric
    if (!/^[0-9]+$/.test(pin)) {
        alert('PIN must contain only digits');
        return;
    }
    
    try {
        // Sign up user with Supabase Auth
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password
        });
        
        if (error) throw error;
        
        if (!data.user) {
            throw new Error('User registration failed');
        }
        
        // Wait a moment for auth to complete
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Save additional user data to users table
        // We need to handle RLS policy by using the authenticated user's session
        // Note: Not including password in users table since Supabase Auth handles that
        const { error: insertError } = await supabase
            .from('users')
            .insert([{
                id: data.user.id,
                username: username,
                email: email,
                pin: pin,
                status: 'online'
            }])
            .select();
        
        if (insertError) {
            console.error('User data insertion error:', insertError);
            // Try again with session refresh
            await supabase.auth.refreshSession();
            
            const { error: retryError } = await supabase
                .from('users')
                .insert([{
                    id: data.user.id,
                    username: username,
                    email: email,
                    pin: pin,
                    status: 'online'
                }])
                .select();
                
            if (retryError) throw retryError;
        }
        
        // Close modal and show success message
        if (registerModal) registerModal.style.display = 'none';
        alert('Registration successful! You can now log in.');
        
        // Reset form
        if (registerForm) registerForm.reset();
    } catch (error) {
        console.error('Registration error:', error);
        alert('Registration failed: ' + (error.message || 'Unknown error'));
    }
}

// Login user
async function loginUser() {
    if (!supabase) {
        console.error('Supabase not initialized');
        alert('Application not ready. Please refresh the page.');
        return;
    }
    
    const email = document.getElementById('login-email')?.value;
    const password = document.getElementById('login-password')?.value;
    
    // Validate inputs
    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }
    
    try {
        // Refresh session first to avoid 403 errors
        await supabase.auth.refreshSession();
        
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password
        });
        
        if (error) throw error;
        
        if (!data.user) {
            throw new Error('Login failed');
        }
        
        currentUser = data.user;
        await loadUserProfile(data.user.id);
        if (loginModal) loginModal.style.display = 'none';
        if (loginForm) loginForm.reset();
        showChatScreen();
        
        // Update user status to online
        await updateUserStatus('online');
    } catch (error) {
        console.error('Login error:', error);
        alert('Login failed: ' + (error.message || 'Unknown error'));
    }
}

// Load user profile
async function loadUserProfile(userId) {
    try {
        const { data, error } = await supabase
            .from('users')
            .select('username')
            .eq('id', userId)
            .single();
        
        if (error) throw error;
        
        currentUsername.textContent = data.username;
        document.getElementById('chat-username').textContent = data.username;
    } catch (error) {
        console.error('Error loading user profile:', error);
    }
}

// Logout user
async function logout() {
    try {
        // Update user status to offline
        await updateUserStatus('offline');
        
        await supabase.auth.signOut();
        currentUser = null;
        currentChatUser = null;
        users = [];
        showCalculatorScreen();
    } catch (error) {
        console.error('Logout error:', error);
    }
}

// Update user status
async function updateUserStatus(status) {
    if (!currentUser) return;
    
    try {
        const { error } = await supabase
            .from('users')
            .update({ status: status })
            .eq('id', currentUser.id);
        
        if (error) throw error;
    } catch (error) {
        console.error('Error updating user status:', error);
    }
}

// Check PIN for login
async function checkPIN(pin) {
    if (!supabase) {
        console.error('Supabase not initialized');
        return;
    }
    
    if (!pin || pin.length < 4) return;
    
    // Validate PIN is numeric
    if (!/^[0-9]+$/.test(pin)) {
        console.warn('PIN must contain only digits');
        return;
    }
    
    try {
        // Get all users to check PINs
        const { data, error } = await supabase
            .from('users')
            .select('id, username, pin');
        
        if (error) throw error;
        
        // Check if entered PIN matches any user
        const user = data.find(u => u.pin === pin);
        
        if (user) {
            // Simulate login with this user
            // In a real app, you would have a more secure way to do this
            console.log(`Welcome ${user.username}! PIN verified.`);
            // For demo purposes, we'll just show the chat screen
            showChatScreen();
        } else {
            console.log('Invalid PIN');
        }
    } catch (error) {
        console.error('PIN check error:', error);
    }
}

// Load users for chat
async function loadUsers() {
    console.log('Loading users, currentUser:', currentUser);
    
    // Check if currentUser is set
    if (!currentUser) {
        console.warn('Cannot load users: currentUser is not set');
        users = [];
        renderUserList();
        return;
    }
    
    if (!currentUser.id) {
        console.warn('Cannot load users: currentUser.id is not set');
        users = [];
        renderUserList();
        return;
    }
    
    try {
        console.log('Querying users table, excluding user ID:', currentUser.id);
        
        // First, try to get all users (this might fail due to RLS)
        const { data: allUsers, error: allUsersError } = await supabase
            .from('users')
            .select('id, username, status');
        
        if (allUsersError) {
            console.error('Error querying all users:', allUsersError);
            
            // If RLS error, try with authenticated session
            if (allUsersError.code === '42501') {
                console.log('RLS error detected, trying with authenticated query');
                
                // Try to refresh the session
                await supabase.auth.refreshSession();
                
                // Try again
                const { data: retryData, error: retryError } = await supabase
                    .from('users')
                    .select('id, username, status');
                
                if (retryError) {
                    console.error('Retry failed:', retryError);
                    users = [];
                    renderUserList();
                    return;
                }
                
                users = (retryData || []).filter(user => user.id !== currentUser.id);
                console.log('Users after retry:', users);
                renderUserList();
                return;
            }
            
            users = [];
            renderUserList();
            return;
        }
        
        // Filter out current user locally
        users = (allUsers || []).filter(user => user.id !== currentUser.id);
        console.log('Users data received:', users);
        
        renderUserList();
    } catch (error) {
        console.error('Error loading users:', error);
        users = [];
        renderUserList();
    }
}

// Render user list
function renderUserList() {
    console.log('Rendering user list, users count:', users ? users.length : 0);
    
    // Check if userList element exists
    if (!userList) {
        console.error('User list element not found');
        return;
    }
    
    userList.innerHTML = '';
    
    // Check if users array exists
    if (!users || !Array.isArray(users)) {
        console.warn('No users data to render');
        return;
    }
    
    // Show a message if no users found
    if (users.length === 0) {
        const noUsersElement = document.createElement('div');
        noUsersElement.className = 'no-users-message';
        noUsersElement.textContent = 'No other users found';
        noUsersElement.style.padding = '20px';
        noUsersElement.style.textAlign = 'center';
        noUsersElement.style.color = '#aaa';
        userList.appendChild(noUsersElement);
        return;
    }
    
    users.forEach(user => {
        // Validate user object
        if (!user || !user.username) {
            console.warn('Skipping invalid user object:', user);
            return;
        }
        
        const userElement = document.createElement('div');
        userElement.className = 'user-item';
        userElement.innerHTML = `
            <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(user.username)}&background=0084ff&color=fff" alt="Profile" class="profile-pic">
            <div class="user-details">
                <div class="username">${user.username}</div>
                <div class="status">${user.status || 'offline'}</div>
            </div>
            <div class="user-status-indicator ${user.status === 'online' ? 'online' : ''}"></div>
        `;
        
        userElement.addEventListener('click', () => {
            selectUser(user);
        });
        
        userList.appendChild(userElement);
    });
}

// Select user for chat
function selectUser(user) {
    console.log('Selecting user:', user);
    
    // Validate user object
    if (!user || !user.username) {
        console.error('Invalid user object provided to selectUser');
        return;
    }
    
    currentChatUser = user;
    
    // Update chat header
    if (chatUsername) {
        chatUsername.textContent = user.username;
    }
    
    if (chatUserStatus) {
        chatUserStatus.textContent = user.status || 'offline';
        chatUserStatus.className = user.status === 'online' ? 'status online' : 'status';
    }
    
    // Highlight selected user
    const userItems = document.querySelectorAll('.user-item');
    userItems.forEach(item => {
        item.classList.remove('active');
    });
    
    // Add active class to selected user (we'll find it by username)
    userItems.forEach(item => {
        const usernameElement = item.querySelector('.username');
        if (usernameElement && usernameElement.textContent === user.username) {
            item.classList.add('active');
        }
    });
    
    // Set up real-time for this chat
    setupRealtime();
    
    // Load messages for this user
    loadMessages();
}

// Load messages
async function loadMessages() {
    if (!currentUser || !currentChatUser) return;
    
    try {
        const { data, error } = await supabase
            .from('messages')
            .select('id, sender_id, receiver_id, message, created_at, seen')
            .or(`and(sender_id.eq.${currentUser.id},receiver_id.eq.${currentChatUser.id}),and(sender_id.eq.${currentChatUser.id},receiver_id.eq.${currentUser.id})`)
            .order('created_at', { ascending: true });
        
        if (error) throw error;
        
        renderMessages(data);
        
        // Scroll to bottom after a short delay to ensure DOM is updated
        setTimeout(() => {
            if (messagesContainer) {
                messagesContainer.scrollTop = messagesContainer.scrollHeight;
            }
        }, 100);
    } catch (error) {
        console.error('Error loading messages:', error);
    }
}

// Render messages
function renderMessages(messages) {
    messagesContainer.innerHTML = '';
    
    messages.forEach(msg => {
        const messageElement = document.createElement('div');
        messageElement.className = `message ${msg.sender_id === currentUser.id ? 'sent' : 'received'}`;
        
        const timestamp = new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const status = msg.sender_id === currentUser.id ? (msg.seen ? '✓✓' : '✓') : '';
        
        messageElement.innerHTML = `
            <div class="message-content">${msg.message}</div>
            <div class="message-time">
                ${timestamp}
                <span class="message-status">${status}</span>
            </div>
        `;
        
        messagesContainer.appendChild(messageElement);
    });
    
    // Scroll to bottom after a short delay to ensure DOM is updated
    setTimeout(() => {
        if (messagesContainer) {
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
    }, 100);
}

// Send message
async function sendMessage() {
    const message = messageInput.value.trim();
    if (!message || !currentUser || !currentChatUser) return;
    
    try {
        const { data, error } = await supabase
            .from('messages')
            .insert([
                {
                    sender_id: currentUser.id,
                    receiver_id: currentChatUser.id,
                    message: message,
                    seen: false
                }
            ])
            .select()
            .single();
        
        if (error) throw error;
        
        // Clear input
        messageInput.value = '';
        
        // Add message to UI
        const messageElement = document.createElement('div');
        messageElement.className = 'message sent';
        
        const timestamp = new Date(data.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        messageElement.innerHTML = `
            <div class="message-content">${data.message}</div>
            <div class="message-time">
                ${timestamp}
                <span class="message-status">✓</span>
            </div>
        `;
        
        messagesContainer.appendChild(messageElement);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    } catch (error) {
        console.error('Error sending message:', error);
        alert('Failed to send message');
    }
}

// Real-time subscriptions
let messagesChannel = null;
let usersChannel = null;

function setupRealtime() {
    // Unsubscribe from existing channels if they exist
    if (messagesChannel) {
        messagesChannel.unsubscribe();
    }
    
    if (usersChannel) {
        usersChannel.unsubscribe();
    }
    
    // Listen for new messages
    messagesChannel = supabase
        .channel('messages')
        .on(
            'postgres_changes',
            {
                event: 'INSERT',
                schema: 'public',
                table: 'messages'
            },
            (payload) => {
                console.log('New message received:', payload);
                
                // Check if this message is relevant to current chat
                if (currentChatUser && currentUser &&
                    ((payload.new.sender_id === currentChatUser.id && payload.new.receiver_id === currentUser.id) ||
                    (payload.new.sender_id === currentUser.id && payload.new.receiver_id === currentChatUser.id))) {
                    
                    // Add new message to UI
                    const messageElement = document.createElement('div');
                    messageElement.className = `message ${payload.new.sender_id === currentUser.id ? 'sent' : 'received'}`;
                    
                    const timestamp = new Date(payload.new.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                    const status = payload.new.sender_id === currentUser.id ? '✓' : '';
                    
                    messageElement.innerHTML = `
                        <div class="message-content">${payload.new.message}</div>
                        <div class="message-time">
                            ${timestamp}
                            <span class="message-status">${status}</span>
                        </div>
                    `;
                    
                    messagesContainer.appendChild(messageElement);
                    messagesContainer.scrollTop = messagesContainer.scrollHeight;
                }
                
                // If this is a message from another user, we might want to notify the user
                if (currentChatUser && currentUser && payload.new.sender_id !== currentUser.id && 
                    payload.new.receiver_id === currentUser.id && 
                    payload.new.sender_id !== currentChatUser.id) {
                    // Show notification or update UI to indicate new message from another user
                    console.log('New message from another user');
                }
            }
        )
        .subscribe();
    
    // Listen for user status changes
    usersChannel = supabase
        .channel('users')
        .on(
            'postgres_changes',
            {
                event: 'UPDATE',
                schema: 'public',
                table: 'users'
            },
            (payload) => {
                console.log('User status update:', payload);
                
                // Update user status in UI
                const userIndex = users.findIndex(u => u.id === payload.new.id);
                if (userIndex !== -1) {
                    users[userIndex] = payload.new;
                    renderUserList();
                }
                
                // Update current chat user status if needed
                if (currentChatUser && payload.new.id === currentChatUser.id) {
                    currentChatUser = payload.new;
                    if (chatUserStatus) {
                        chatUserStatus.textContent = payload.new.status || 'offline';
                        chatUserStatus.className = payload.new.status === 'online' ? 'status online' : 'status';
                    }
                }
            }
        )
        .subscribe();
    
    console.log('Real-time subscriptions set up');
}