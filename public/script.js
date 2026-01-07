// Your JavaScript code here
console.log('Website loaded successfully!');

// Handle form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        service: document.getElementById('service').value,
        message: document.getElementById('message').value
    };
    
    console.log('Form submitted:', formData);
    
    // Show success message
    alert('Thank you for your request! We will contact you within 24 hours.');
    
    // Reset form
    this.reset();
    
    // In a real application, you would send this data to your server
    // Example:
    // fetch('/api/contact', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(formData)
    // })
    // .then(response => response.json())
    // .then(data => console.log('Success:', data))
    // .catch(error => console.error('Error:', error));
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== PROJECT SLIDER FUNCTIONALITY =====
let currentSlide = 0;
let slideInterval;
const slides = document.querySelectorAll('.project-slide');
const dots = document.querySelectorAll('.dot');
const totalSlides = slides.length;

// Show specific slide
function showSlide(index) {
    // Wrap around if index is out of bounds
    if (index >= totalSlides) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = totalSlides - 1;
    } else {
        currentSlide = index;
    }
    
    // Hide all slides
    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    
    // Remove active class from all dots
    dots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    // Show current slide
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

// Next slide
function nextSlide() {
    showSlide(currentSlide + 1);
}

// Previous slide
function prevSlide() {
    showSlide(currentSlide - 1);
}

// Auto advance slides
function startSlideshow() {
    slideInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
}

// Stop slideshow
function stopSlideshow() {
    clearInterval(slideInterval);
}

// Initialize slideshow
startSlideshow();

// Previous/Next button event listeners
document.querySelector('.prev-btn').addEventListener('click', () => {
    prevSlide();
    stopSlideshow();
    startSlideshow(); // Restart timer after manual navigation
});

document.querySelector('.next-btn').addEventListener('click', () => {
    nextSlide();
    stopSlideshow();
    startSlideshow(); // Restart timer after manual navigation
});

// Dot navigation
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showSlide(index);
        stopSlideshow();
        startSlideshow(); // Restart timer after manual navigation
    });
});

// Pause slideshow on hover
document.querySelector('.slider-wrapper').addEventListener('mouseenter', stopSlideshow);
document.querySelector('.slider-wrapper').addEventListener('mouseleave', startSlideshow);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        prevSlide();
        stopSlideshow();
        startSlideshow();
    } else if (e.key === 'ArrowRight') {
        nextSlide();
        stopSlideshow();
        startSlideshow();
    }
});
