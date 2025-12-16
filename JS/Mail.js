// Contact Form Functionality with EmailJS
document.addEventListener('DOMContentLoaded', function() {
    // EmailJS Configuration - REPLACE WITH YOUR ACTUAL CREDENTIALS
    const EMAILJS_CONFIG = {
        SERVICE_ID: 'service_zzmx6x1', // Replace with your EmailJS Service ID
        TEMPLATE_ID: 'template_jd38b5d', // Replace with your EmailJS Template ID
        PUBLIC_KEY: 'QgHtfp5FAv7-gctJ5' // Replace with your EmailJS Public Key
    };
    
    // Initialize EmailJS
    (function() {
        emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
    })();
    
    // DOM Elements
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const successMessage = document.getElementById('successMessage');
    const errorMessage = document.getElementById('errorMessage');
    const errorText = document.getElementById('errorText');
    const charCounter = document.getElementById('charCounter');
    const messageTextarea = document.getElementById('message');
    
    // Form Validation
    function validateForm() {
        let isValid = true;
        
        // Reset all errors
        document.querySelectorAll('.error-message').forEach(error => {
            error.style.display = 'none';
        });
        document.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('error');
        });
        
        // Validate Name
        const name = document.getElementById('name').value.trim();
        if (name.length < 2) {
            showError('name', 'Name must be at least 2 characters long');
            isValid = false;
        }
        
        // Validate Email
        const email = document.getElementById('email').value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showError('email', 'Please enter a valid email address');
            isValid = false;
        }
        
        // Validate Subject
        const subject = document.getElementById('subject').value.trim();
        if (subject.length < 3) {
            showError('subject', 'Subject must be at least 3 characters long');
            isValid = false;
        }
        
        // Validate Message
        const message = document.getElementById('message').value.trim();
        if (message.length < 10) {
            showError('message', 'Message must be at least 10 characters long');
            isValid = false;
        }
        
        return isValid;
    }
    
    function showError(fieldId, message) {
        const errorElement = document.getElementById(`${fieldId}Error`);
        const formGroup = document.getElementById(fieldId).closest('.form-group');
        
        errorElement.textContent = message;
        errorElement.style.display = 'flex';
        formGroup.classList.add('error');
        
        // Scroll to error
        errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    
    // Character Counter for Message
    if (messageTextarea) {
        messageTextarea.addEventListener('input', function() {
            const length = this.value.length;
            const maxLength = 1000;
            
            // Update character counter
            if (charCounter) {
                charCounter.textContent = `${length}/${maxLength} characters`;
                charCounter.classList.remove('warning', 'error');
                
                if (length > maxLength * 0.8) {
                    charCounter.classList.add('warning');
                }
                if (length > maxLength) {
                    charCounter.classList.add('error');
                }
            }
            
            // Truncate if exceeds max length
            if (length > maxLength) {
                this.value = this.value.substring(0, maxLength);
            }
        });
        
        // Create character counter if it doesn't exist
        if (!charCounter) {
            const counter = document.createElement('div');
            counter.id = 'charCounter';
            counter.className = 'char-counter';
            counter.textContent = `0/1000 characters`;
            messageTextarea.parentNode.appendChild(counter);
        }
    }
    
    // Form Submission Handler
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Hide previous messages
            successMessage.style.display = 'none';
            errorMessage.style.display = 'none';
            
            // Validate form
            if (!validateForm()) {
                return;
            }
            
            // Disable submit button and show loading state
            submitBtn.disabled = true;
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<div class="loading-spinner"></div>Sending...';
            
            try {
                // Get form data
                const formData = {
                    name: document.getElementById('name').value.trim(),
                    email: document.getElementById('email').value.trim(),
                    subject: document.getElementById('subject').value.trim(),
                    message: document.getElementById('message').value.trim(),
                    phone: document.getElementById('phone')?.value.trim() || 'Not provided',
                    timestamp: new Date().toLocaleString('en-IN', {
                        timeZone: 'Asia/Kolkata'
                    })
                };
                
                // Send email using EmailJS
                const response = await emailjs.send(
                    EMAILJS_CONFIG.SERVICE_ID,
                    EMAILJS_CONFIG.TEMPLATE_ID,
                    formData
                );
                
                // Success
                console.log('Email sent successfully:', response);
                
                // Show success message
                successMessage.style.display = 'flex';
                successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
                
                // Reset form
                contactForm.reset();
                
                // Reset character counter
                if (charCounter) {
                    charCounter.textContent = '0/1000 characters';
                    charCounter.classList.remove('warning', 'error');
                }
                
                // Auto-hide success message after 10 seconds
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 10000);
                
            } catch (error) {
                // Error handling
                console.error('Email sending failed:', error);
                
                // Show appropriate error message
                let errorMsg = 'Failed to send message. Please try again.';
                
                if (error.text) {
                    try {
                        const errorData = JSON.parse(error.text);
                        errorMsg = errorData.message || errorMsg;
                    } catch (e) {
                        // If not JSON, use the text directly
                        errorMsg = error.text;
                    }
                }
                
                errorText.textContent = errorMsg;
                errorMessage.style.display = 'flex';
                errorMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
                
                // Auto-hide error message after 8 seconds
                setTimeout(() => {
                    errorMessage.style.display = 'none';
                }, 8000);
                
            } finally {
                // Re-enable submit button
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }
        });
    }
    
    // Input validation on blur
    const inputs = ['name', 'email', 'subject', 'message'];
    inputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            input.addEventListener('blur', function() {
                const value = this.value.trim();
                const fieldId = this.id;
                
                // Reset error for this field
                const errorElement = document.getElementById(`${fieldId}Error`);
                const formGroup = this.closest('.form-group');
                
                if (errorElement) {
                    errorElement.style.display = 'none';
                    formGroup.classList.remove('error');
                }
                
                // Validate specific fields
                if (value) {
                    switch (fieldId) {
                        case 'email':
                            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                            if (!emailRegex.test(value)) {
                                showError('email', 'Please enter a valid email address');
                            }
                            break;
                        case 'name':
                            if (value.length < 2) {
                                showError('name', 'Name must be at least 2 characters');
                            }
                            break;
                        case 'subject':
                            if (value.length < 3) {
                                showError('subject', 'Subject must be at least 3 characters');
                            }
                            break;
                        case 'message':
                            if (value.length < 10) {
                                showError('message', 'Message must be at least 10 characters');
                            }
                            break;
                    }
                }
            });
            
            // Real-time validation for email
            if (inputId === 'email') {
                input.addEventListener('input', function() {
                    const value = this.value.trim();
                    if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                        this.style.borderColor = 'var(--red)';
                    } else {
                        this.style.borderColor = '';
                    }
                });
            }
        }
    });
    
    // Form reset button (optional)
    const resetForm = () => {
        contactForm.reset();
        successMessage.style.display = 'none';
        errorMessage.style.display = 'none';
        document.querySelectorAll('.error-message').forEach(error => {
            error.style.display = 'none';
        });
        document.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('error');
        });
        if (charCounter) {
            charCounter.textContent = '0/1000 characters';
            charCounter.classList.remove('warning', 'error');
        }
    };
    
    // Add reset button to form footer
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'reset-btn';
    resetBtn.innerHTML = '<i class="fas fa-redo"></i> Clear Form';
    resetBtn.style.cssText = `
        background: transparent;
        border: 1px solid var(--red);
        color: var(--red);
        padding: 0.5rem 1rem;
        border-radius: 50px;
        cursor: pointer;
        font-family: 'Exo 2', sans-serif;
        transition: var(--transition);
        font-size: 0.9rem;
    `;
    resetBtn.addEventListener('mouseenter', function() {
        this.style.backgroundColor = 'rgba(255, 51, 51, 0.1)';
    });
    resetBtn.addEventListener('mouseleave', function() {
        this.style.backgroundColor = 'transparent';
    });
    resetBtn.addEventListener('click', resetForm);
    
    // Add reset button to form footer if it exists
    const formFooter = document.querySelector('.form-footer');
    if (formFooter) {
        formFooter.appendChild(resetBtn);
    }
    
    // Add animation to form inputs
    const formGroups = document.querySelectorAll('.form-group');
    formGroups.forEach((group, index) => {
        group.style.opacity = '0';
        group.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            group.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            group.style.opacity = '1';
            group.style.transform = 'translateY(0)';
        }, index * 100);
    });
});