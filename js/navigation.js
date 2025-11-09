// Navigation and routing utilities

/**
 * Navigate to a page with query parameters
 * @param {string} page - Page URL
 * @param {Object} params - Query parameters object
 */
function navigateTo(page, params = {}) {
    let url = page;
    const queryString = Object.keys(params)
        .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
        .join('&');
    
    if (queryString) {
        url += `?${queryString}`;
    }
    
    window.location.href = url;
}

/**
 * Get query parameter from URL
 * @param {string} name - Parameter name
 * @returns {string|null} Parameter value or null
 */
function getQueryParam(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

/**
 * Check authentication and redirect if not logged in
 * @param {string} redirectTo - Page to redirect to if not authenticated
 */
function requireAuth(redirectTo = 'login.html') {
    if (!checkAuth()) {
        window.location.href = redirectTo;
    }
}

