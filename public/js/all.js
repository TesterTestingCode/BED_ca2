let logoutTimer; // Variable to store the timer ID
const timeoutDuration = 1000 * 60 * 5; // 5 minutes in milliseconds

function startTimer() {
    // Clear any existing timer first to prevent duplicates
    if (logoutTimer) clearTimeout(logoutTimer);

    // Set a new timer
    logoutTimer = setTimeout(() => {
        alert("Session expired due to inactivity.");
        // Logic to logout user, e.g., localStorage.removeItem('token');
        window.location.href = '/login.html';
    }, timeoutDuration);
}

// Function to reset the timer when the user is active
function resetTimer() {
    startTimer();
}

// 2. Attach the Listener to the Body
// 'click' handles the specific request, but 'mousemove' or 'keypress' are also common for "activity"
document.body.addEventListener('click', resetTimer);

// Initialize the timer on page load
startTimer();