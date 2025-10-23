// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navMenu = document.getElementById('nav-menu');
mobileMenuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    mobileMenuBtn.innerHTML = navMenu.classList.contains('active') ?
        '<i class="fas fa-times"></i>' :
        '<i class="fas fa-bars"></i>';
});
// Close mobile menu when clicking on a link
document.querySelectorAll('#nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    });
});
// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});
// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});
// Form validation
function validateForm(formId) {
    const form = document.getElementById(formId);
    const inputs = form.querySelectorAll('.form-control[required]');
    let isValid = true;
    inputs.forEach(input => {
        const errorMessage = document.getElementById(`${input.id}-error`);
        if (!input.value.trim()) {
            if (errorMessage) {
                errorMessage.textContent = 'This field is required';
                errorMessage.classList.add('show');
            }
            isValid = false;
        } else if (input.type === 'email' && !validateEmail(input.value)) {
            if (errorMessage) {
                errorMessage.textContent = 'Please enter a valid email address';
                errorMessage.classList.add('show');
            }
            isValid = false;
        } else if (input.type === 'tel' && !validatePhone(input.value)) {
            if (errorMessage) {
                errorMessage.textContent = 'Please enter a valid phone number';
                errorMessage.classList.add('show');
            }
            isValid = false;
        } else {
            if (errorMessage) {
                errorMessage.textContent = '';
                errorMessage.classList.remove('show');
            }
        }
    });
    return isValid;
}

function validateEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

function validatePhone(phone) {
    const re = /^[\d\s\-\+\(\)]+$/;
    return re.test(String(phone)) && phone.replace(/\D/g, '').length >= 10;
}
// Show success message
function showSuccessMessage(message) {
    const successMessage = document.getElementById('success-message');
    const successText = document.getElementById('success-text');
    successText.textContent = message;
    successMessage.classList.add('show');
    setTimeout(() => {
        successMessage.classList.remove('show');
    }, 3000);
}
// Appointment form submission
document.getElementById('appointment-form').addEventListener('submit', function (e) {
    e.preventDefault();
    if (validateForm('appointment-form')) {
        // In a real application, you would submit the form data to a server here
        showSuccessMessage('Your appointment request has been submitted successfully!');
        this.reset();
    }
});
// Contact form submission
document.getElementById('contact-form').addEventListener('submit', function (e) {
    e.preventDefault();
    if (validateForm('contact-form')) {
        // In a real application, you would submit the form data to a server here
        showSuccessMessage('Your message has been sent successfully!');
        this.reset();
    }
});
// Newsletter form submission
document.getElementById('newsletter-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const emailInput = this.querySelector('input[type="email"]');
    if (emailInput.value.trim() && validateEmail(emailInput.value)) {
        // In a real application, you would submit the email to a server here
        showSuccessMessage('You have been subscribed to our newsletter!');
        this.reset();
    }
});
// Clear error messages on input
document.querySelectorAll('.form-control').forEach(input => {
    input.addEventListener('input', function () {
        const errorMessage = document.getElementById(`${this.id}-error`);
        if (errorMessage) {
            errorMessage.textContent = '';
            errorMessage.classList.remove('show');
        }
    });
});
// Fade-in animation on scroll
function checkFadeIn() {
    const elements = document.querySelectorAll('.fade-in');
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
}
window.addEventListener('scroll', checkFadeIn);
window.addEventListener('load', checkFadeIn);
