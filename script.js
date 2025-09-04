
// ==============================================
// SMOOTH SCROLLING FOR NAVIGATION LINKS
// ==============================================

// Find all links that point to sections on the same page (starting with #)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    // Add click event listener to each link
    anchor.addEventListener('click', function (e) {
        e.preventDefault(); // Prevent default jump behavior
        
        // Find the target section and scroll to it smoothly
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// ==============================================
// HEADER SHADOW EFFECT ON SCROLL
// ==============================================

// Add or remove shadow to header when user scrolls
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    
    // If user has scrolled more than 100px, add stronger shadow
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
    } else {
        // Otherwise, use default shadow
        header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    }
});

// ==============================================
// MOBILE MENU FUNCTIONALITY
// ==============================================

// Function to show/hide mobile menu
function toggleMobileMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active'); // Add or remove 'active' class
}

// Function to close mobile menu
function closeMobileMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.remove('active'); // Remove 'active' class
}

// Close mobile menu when clicking outside of navigation
document.addEventListener('click', function(e) {
    const nav = document.querySelector('nav');
    const navLinks = document.getElementById('navLinks');

    // If click is outside nav and menu is open, close it
    if (!nav.contains(e.target) && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
    }
});

// Close mobile menu when window is resized to desktop size
window.addEventListener('resize', function() {
    // If screen becomes wider than 768px (desktop), close mobile menu
    if (window.innerWidth > 768) {
        const navLinks = document.getElementById('navLinks');
        navLinks.classList.remove('active');
    }
});

// ==============================================
// CONTACT FORM HANDLING
// ==============================================

// Handle contact form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent form from actually submitting

    // Get form field values
    const nameField = this.querySelector('input[type="text"]');
    const emailField = this.querySelector('input[type="email"]');
    const subjectField = this.querySelector('input[placeholder="Subject"]');
    const messageField = this.querySelector('textarea');
    
    const name = nameField.value;
    const email = emailField.value;
    const subject = subjectField.value;
    const message = messageField.value;

    // Check if required fields are filled
    if (!name || !email || !message) {
        alert('Please fill in all required fields.');
        return; // Stop execution if validation fails
    }

    // Check if email format is valid
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return; // Stop execution if email is invalid
    }

    // If everything is valid, show success message
    alert('Thank you for your message! I will get back to you soon.');
    
    // Clear the form
    this.reset();
});
