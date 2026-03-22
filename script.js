// Character counter for textarea
const messageTextarea = document.getElementById('message');
const charCount = document.getElementById('charCount');

if (messageTextarea && charCount) {
    messageTextarea.addEventListener('input', function() {
        const currentLength = this.value.length;
        charCount.textContent = currentLength;
        
        // Change color when approaching limit (black/white theme)
        if (currentLength > 4500) {
            charCount.style.fontWeight = 'bold';
        } else {
            charCount.style.fontWeight = 'normal';
        }
    });
}

// Toggle center code field based on entrepreneur checkbox
const entrepreneurCheckbox = document.getElementById('akshayaEntrepreneur');
const centerCodeGroup = document.getElementById('centerCodeGroup');
const centerCodeInput = document.getElementById('centerCode');

if (entrepreneurCheckbox && centerCodeGroup) {
    entrepreneurCheckbox.addEventListener('change', function() {
        if (this.checked) {
            centerCodeGroup.style.display = 'block';
            centerCodeInput.required = true;
        } else {
            centerCodeGroup.style.display = 'none';
            centerCodeInput.required = false;
            centerCodeInput.value = '';
        }
    });
}

// Form validation and submission
const feedbackForm = document.getElementById('feedbackForm');
const successMessage = document.getElementById('successMessage');

if (feedbackForm) {
    feedbackForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate form
        if (!this.checkValidity()) {
            // Show validation messages
            this.reportValidity();
            return;
        }
        
        // Get form data
        const formData = new FormData(this);
        const formObject = {};
        
        formData.forEach((value, key) => {
            formObject[key] = value;
        });
        
        // Log form data (in real application, this would be sent to server)
        console.log('Form submitted with data:', formObject);
        
        // Show success message
        feedbackForm.style.display = 'none';
        successMessage.style.display = 'block';
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Reset form after 5 seconds and hide success message
        setTimeout(function() {
            feedbackForm.reset();
            feedbackForm.style.display = 'block';
            successMessage.style.display = 'none';
            charCount.textContent = '0';
        }, 5000);
    });
}

// Mobile menu toggle (if needed in future)
const createMobileMenu = () => {
    const nav = document.querySelector('.nav');
    const menuToggle = document.createElement('button');
    menuToggle.className = 'menu-toggle';
    menuToggle.innerHTML = '☰';
    menuToggle.style.display = 'none';
    
    if (window.innerWidth <= 768) {
        menuToggle.style.display = 'block';
    }
    
    // Add to header
    const header = document.querySelector('.header .container');
    if (header && !document.querySelector('.menu-toggle')) {
        header.insertBefore(menuToggle, nav);
    }
    
    menuToggle.addEventListener('click', function() {
        nav.classList.toggle('active');
    });
};

// Phone number validation
const mobileInput = document.getElementById('mobile');
if (mobileInput) {
    mobileInput.addEventListener('input', function(e) {
        // Remove non-numeric characters
        this.value = this.value.replace(/\D/g, '');
        
        // Limit to 10 digits
        if (this.value.length > 10) {
            this.value = this.value.slice(0, 10);
        }
    });
    
    mobileInput.addEventListener('blur', function() {
        if (this.value.length > 0 && this.value.length !== 10) {
            this.setCustomValidity('Mobile number must be exactly 10 digits');
        } else {
            this.setCustomValidity('');
        }
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Form field focus effects
const formInputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');
formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.classList.remove('focused');
    });
});

// Initialize on page load
window.addEventListener('load', function() {
    console.log('Akshaya Portal Clone Loaded');
    // createMobileMenu(); // Uncomment if mobile menu needed
});

// Handle window resize
window.addEventListener('resize', function() {
    // Add any responsive handlers here if needed
});
