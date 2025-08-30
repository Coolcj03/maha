// 🚀 Mahadeva Electronics Frontend Configuration
// Update this file to change API endpoints for different deployments

// API Configuration
window.API_CONFIG = {
    // Development (local)
    development: {
        API_BASE: 'http://localhost:8000',
        DEBUG: true
    },
    
    // Railway (old deployment)
    railway: {
        API_BASE: 'https://website-production-bacf.up.railway.app',
        DEBUG: false
    },
    
    // Render (new deployment) - UPDATE THIS AFTER DEPLOYMENT
    render: {
        API_BASE: 'https://your-app-name.onrender.com', // ← UPDATE THIS
        DEBUG: false
    }
};

// Current environment - change this to switch between deployments
const CURRENT_ENV = 'render'; // Options: 'development', 'railway', 'render'

// Set the API base URL
window.API_BASE = window.API_CONFIG[CURRENT_ENV].API_BASE;

// Debug mode
window.DEBUG_MODE = window.API_CONFIG[CURRENT_ENV].DEBUG;

// Log configuration
if (window.DEBUG_MODE) {
    console.log('🚀 Mahadeva Electronics Frontend Configuration:');
    console.log('📍 Environment:', CURRENT_ENV);
    console.log('🔗 API Base:', window.API_BASE);
    console.log('🐛 Debug Mode:', window.DEBUG_MODE);
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = window.API_CONFIG;
}
