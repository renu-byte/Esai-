// Authentication and user management

/**
 * Check if user is authenticated
 * @returns {boolean} True if user is logged in
 */
function checkAuth() {
    const userData = localStorage.getItem('userData');
    return userData !== null;
}

/**
 * Get current user data
 * @returns {Object|null} User data object or null
 */
function getUserData() {
    const userData = localStorage.getItem('userData');
    return userData ? JSON.parse(userData) : null;
}

/**
 * Save user data to localStorage
 * @param {string} name - User's name
 * @param {string} contact - User's phone or email
 */
function saveUserData(name, contact) {
    const userData = {
        name: name,
        contact: contact,
        loginTime: new Date().toISOString()
    };
    localStorage.setItem('userData', JSON.stringify(userData));
}

/**
 * Clear user data (logout)
 */
function logout() {
    localStorage.removeItem('userData');
}

// Login form handler
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('userName').value.trim();
            const contact = document.getElementById('userContact').value.trim();
            
            // Validation
            if (!name || !contact) {
                alert('Please fill in all fields');
                return;
            }
            
            // Basic email/phone validation
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const phonePattern = /^[\d\s\-\+\(\)]+$/;
            
            if (!emailPattern.test(contact) && !phonePattern.test(contact)) {
                alert('Please enter a valid email address or phone number');
                return;
            }
            
            // Save user data
            saveUserData(name, contact);
            
            // Redirect to selection page
            window.location.href = 'selection.html';
        });
    }
});

