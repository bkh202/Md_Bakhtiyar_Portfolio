// Minimal Loading Animation
function initMinimalLoading() {
    const loadingScreen = document.getElementById('minimalLoading');
    const loadingText = document.querySelector('.loading-text');
    const loadingPercentage = document.createElement('div');
    
    // Add percentage display (optional)
    loadingPercentage.className = 'loading-percentage';
    loadingPercentage.textContent = '0%';
    document.querySelector('.loading-status').appendChild(loadingPercentage);
    
    // Loading messages
    const messages = [
        "Launching Portfolio",
        "Initializing Systems",
        "Loading Modules",
        "Almost Ready"
    ];
    
    // Simulate loading progress
    let progress = 0;
    let messageIndex = 0;
    
    // Update progress every 50ms
    const progressInterval = setInterval(() => {
        progress += Math.random() * 5; // Random increment
        if (progress > 100) progress = 100;
        
        // Update percentage
        loadingPercentage.textContent = `${Math.floor(progress)}%`;
        
        // Change message at certain percentages
        if (progress >= 25 && messageIndex === 0) {
            messageIndex = 1;
            loadingText.textContent = messages[messageIndex];
        } else if (progress >= 50 && messageIndex === 1) {
            messageIndex = 2;
            loadingText.textContent = messages[messageIndex];
        } else if (progress >= 75 && messageIndex === 2) {
            messageIndex = 3;
            loadingText.textContent = messages[messageIndex];
        }
        
        // When complete
        if (progress >= 100) {
            clearInterval(progressInterval);
            
            // Brief pause at 100%
            setTimeout(() => {
                hideLoadingScreen();
            }, 300);
        }
    }, 50);
    
    // Fallback: Hide after max 3 seconds
    setTimeout(() => {
        if (loadingScreen && !loadingScreen.classList.contains('hidden')) {
            hideLoadingScreen();
        }
    }, 3000);
}

function hideLoadingScreen() {
    const loadingScreen = document.getElementById('minimalLoading');
    
    if (loadingScreen) {
        // Add fade-out animation
        loadingScreen.classList.add('hidden');
        
        // Remove from DOM after animation
        setTimeout(() => {
            if (loadingScreen.parentNode) {
                loadingScreen.style.display = 'none';
            }
        }, 500);
    }
    
    // Enable scrolling and show content
    document.body.style.overflow = 'auto';
    document.body.style.opacity = '1';
}

// Handle page visibility
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
        sessionStorage.removeItem('portfolioLoaded');
    }
});

// Handle browser back/forward
window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
        hideLoadingScreen();
    }
});

// Quick version - Show on first load only
if (!sessionStorage.getItem('portfolioLoaded')) {
    // Show loading screen
    document.addEventListener('DOMContentLoaded', initMinimalLoading);
    sessionStorage.setItem('portfolioLoaded', 'true');
} else {
    // Hide immediately on subsequent visits
    document.addEventListener('DOMContentLoaded', () => {
        const loadingScreen = document.getElementById('minimalLoading');
        if (loadingScreen) {
            loadingScreen.style.display = 'none';
        }
        document.body.style.overflow = 'auto';
    });
}

// Export if using modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { initMinimalLoading, hideLoadingScreen };
}