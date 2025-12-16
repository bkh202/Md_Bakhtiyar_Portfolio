const projectDemoBtns = document.querySelectorAll('.project-demo-btn');
const projectModal = document.getElementById('projectModal');
const projectModalTitle = document.getElementById('projectModalTitle');
const projectModalClose = document.getElementById('projectModalClose');
const demoCarousel = document.getElementById('demoCarousel');
const carouselSlides = document.querySelector('.carousel-slides');
const carouselIndicators = document.querySelector('.carousel-indicators');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const videoPlayer = document.getElementById('videoPlayer');
const demoVideo = document.getElementById('demoVideo');
const playPauseBtn = document.getElementById('playPauseBtn');
const progressBar = document.getElementById('progressBar');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const toggleViewBtn = document.getElementById('toggleViewBtn');
const githubBtn = document.getElementById('githubBtn');
const liveBtn = document.getElementById('liveBtn');
const projectDate = document.getElementById('projectDate');
const projectStatus = document.getElementById('projectStatus');
const projectRole = document.getElementById('projectRole');
const projectOverview = document.getElementById('projectOverview');
const featureList = document.getElementById('featureList');
const techStack = document.getElementById('techStack');

// Project Demo Data
const projectsData = {
    fitai: {
        title: "FitAI – AI-Integrated Fitness Web App",
        date: "August 2025 - October 2025",
        status: "Completed",
        role: "Full Stack Developer",
        overview: "AI-powered fitness application that provides personalized BMI tracking, diet plans, and workout guidance using OpenRouter API. Features include session-based authentication, Spring Boot caching, and RESTful APIs with 95% accuracy.",
        features: [
            "AI-powered fitness recommendations using OpenRouter API",
            "BMI tracking with 95% accuracy against test datasets",
            "Session-based authentication for 100+ user accounts",
            "30% faster API response through Spring Boot caching",
            "Daily diet recommendations for 200+ users",
            "Responsive web interface with modern UI/UX"
        ],
        technologies: ["Java", "Spring Boot", "JSP", "Hibernate", "MySQL", "JavaScript", "HTML", "CSS", "OpenRouter API"],
        images: [
            {
                url: "images/home.png",
                caption: "FitAI  - Home Page"
            },
            {
                url: "images/Login.png",
                caption: "FitAI - Login Page"
            },
            {
                url: "images/Dashboard.png",
                caption: "FitAI - DashBoard Interface"
            },
            {
                url: "images/helth.png",
                caption: "FitAI - Healthy Food DashBoard"
            },
            {
                url: "images/food.png",
                caption: "FitAI Dashboard - Food "
            },
            {
                url: "images/muselgroup.png",
                caption: "FitAI - Video for Workout"
            },
            {
                url: "images/progress.png",
                caption: "FitAI - Progress Tracker With Graph"
            },
            {
                url: "images/chatbot.png",
                caption: "FitAI - ChatBot for Fitness Query"
            },
             {
                url: "images/BMI.png",
                caption: "FitAI - BMI Dashboard with Graph "
            }

        ],
        video: "videos/DemoAi.mp4",
        github: "https://github.com/bkh202/FitAi",
        live: "https://fitai-demo.example.com"
    },
    imageshare: {
        title: "ImageShareHub – Secure Media Storage",
        date: "May 2025 - July 2025",
        status: "Completed",
        role: "Backend Developer",
        overview: "Secure media storage and sharing platform with Hibernate ORM optimization, session authentication, and dynamic editing features. Handles 500+ monthly uploads with 40% faster load times.",
        features: [
            "Secure media platform handling 500+ monthly uploads",
            "40% faster load time through Hibernate query optimization",
            "Private sharing for 200+ users with session authentication",
            "Dynamic editing features with <100ms response time",
            "Advanced search and filtering capabilities",
            "User-friendly media management interface"
        ],
        technologies: ["Java", "JSP", "Servlets", "Hibernate", "MySQL", "HTML", "CSS", "JavaScript"],
        images: [
            {
                url: "images/HomePage.png",
                caption: "ImageShareHub - Home Page"
            },
            {
                url: "images/ImageShareHubDash.png",
                caption: "ImageShareHub - Main DashBoard"
            },
            {
                url: "images/Uplaod.png",
                caption: "ImageShareHub - Upload Media Management"
            },
            {
                url: "images/Gellery.png",
                caption: "ImageShareHub - Gallery Interface"
            }
        ],
        video: "videos/ShareHub.mp4",
        github: "https://github.com/bkh202/ImageShareHub",
        live: "https://imageshare-demo.example.com"
    }
};

// Carousel State
let currentSlide = 0;
let currentProject = null;
let isVideoMode = false;

// Initialize Project Demo Modal
function initProjectDemo() {
    // Add click event to demo buttons
    projectDemoBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const projectType = this.getAttribute('data-project');
            
            // Check if it's a live demo or image demo
            if (projectType.includes('live')) {
                // Extract base project name (remove -live suffix)
                const baseProject = projectType.replace('-live', '');
                const projectData = projectsData[baseProject];
                
                if (projectData && projectData.live) {
                    // Open live demo in new tab
                    window.open(projectData.live, '_blank');
                }
            } else {
                // Show modal with images/videos
                openProjectModal(projectType);
            }
        });
    });
    
    // Carousel Navigation
    prevBtn.addEventListener('click', showPrevSlide);
    nextBtn.addEventListener('click', showNextSlide);
    
    // Video Controls
    demoVideo.addEventListener('timeupdate', updateProgressBar);
    demoVideo.addEventListener('ended', handleVideoEnded);
    
    playPauseBtn.addEventListener('click', togglePlayPause);
    progressBar.addEventListener('input', seekVideo);
    fullscreenBtn.addEventListener('click', toggleFullscreen);
    
    // Toggle View
    toggleViewBtn.addEventListener('click', toggleViewMode);
    
    // Close Modal
    projectModalClose.addEventListener('click', closeProjectModal);
    
    // Close modal when clicking outside
    projectModal.addEventListener('click', function(e) {
        if (e.target === projectModal) {
            closeProjectModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && projectModal.classList.contains('active')) {
            closeProjectModal();
        }
        
        // Keyboard navigation for carousel
        if (projectModal.classList.contains('active') && !isVideoMode) {
            if (e.key === 'ArrowLeft') showPrevSlide();
            if (e.key === 'ArrowRight') showNextSlide();
        }
    });
}

// Open Project Modal
function openProjectModal(projectType) {
    const projectData = projectsData[projectType];
    
    if (!projectData) return;
    
    currentProject = projectType;
    currentSlide = 0;
    isVideoMode = false;
    
    // Update Modal Title
    projectModalTitle.textContent = projectData.title;
    
    // Update Project Info
    projectDate.textContent = projectData.date;
    projectStatus.textContent = projectData.status;
    projectRole.textContent = projectData.role;
    projectOverview.textContent = projectData.overview;
    
    // Update Features List
    featureList.innerHTML = '';
    projectData.features.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        featureList.appendChild(li);
    });
    
    // Update Technologies
    techStack.innerHTML = '';
    projectData.technologies.forEach(tech => {
        const span = document.createElement('span');
        span.textContent = tech;
        techStack.appendChild(span);
    });
    
    // Update Links
    githubBtn.href = projectData.github;
    liveBtn.href = projectData.live;
    
    // Initialize Carousel
    initializeCarousel(projectData.images);
    
    // Set Video Source
    if (projectData.video) {
        demoVideo.src = projectData.video;
    }
    
    // Show Image Carousel, Hide Video Player
    carouselSlides.parentElement.style.display = 'block';
    videoPlayer.style.display = 'none';
    toggleViewBtn.innerHTML = '<i class="fas fa-exchange-alt"></i><span>Switch to Video</span>';
    
    // Open Modal
    projectModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Reset video
    demoVideo.pause();
    demoVideo.currentTime = 0;
    playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
}

// Initialize Carousel
function initializeCarousel(images) {
    // Clear existing slides and indicators
    carouselSlides.innerHTML = '';
    carouselIndicators.innerHTML = '';
    
    // Create Slides
    images.forEach((image, index) => {
        // Create Slide
        const slide = document.createElement('div');
        slide.className = `carousel-slide ${index === 0 ? 'active' : ''}`;
        
        const img = document.createElement('img');
        img.src = image.url;
        img.alt = image.caption;
        
        const caption = document.createElement('div');
        caption.className = 'slide-caption';
        caption.textContent = image.caption;
        
        slide.appendChild(img);
        slide.appendChild(caption);
        carouselSlides.appendChild(slide);
        
        // Create Indicator
        const indicator = document.createElement('div');
        indicator.className = `indicator ${index === 0 ? 'active' : ''}`;
        indicator.dataset.index = index;
        
        indicator.addEventListener('click', () => {
            goToSlide(index);
        });
        
        carouselIndicators.appendChild(indicator);
    });
    
    // Update carousel position
    updateCarousel();
}

// Update Carousel Position
function updateCarousel() {
    carouselSlides.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    // Update active states
    document.querySelectorAll('.carousel-slide').forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSlide);
    });
    
    document.querySelectorAll('.indicator').forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentSlide);
    });
}

// Navigation Functions
function showPrevSlide() {
    if (isVideoMode) return;
    
    const slides = document.querySelectorAll('.carousel-slide');
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateCarousel();
}

function showNextSlide() {
    if (isVideoMode) return;
    
    const slides = document.querySelectorAll('.carousel-slide');
    currentSlide = (currentSlide + 1) % slides.length;
    updateCarousel();
}

function goToSlide(index) {
    if (isVideoMode) return;
    
    const slides = document.querySelectorAll('.carousel-slide');
    if (index >= 0 && index < slides.length) {
        currentSlide = index;
        updateCarousel();
    }
}

// Video Controls
function togglePlayPause() {
    if (demoVideo.paused) {
        demoVideo.play();
        playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
    } else {
        demoVideo.pause();
        playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
    }
}

function updateProgressBar() {
    const value = (demoVideo.currentTime / demoVideo.duration) * 100;
    progressBar.value = value;
}

function seekVideo() {
    const time = (progressBar.value / 100) * demoVideo.duration;
    demoVideo.currentTime = time;
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        videoPlayer.requestFullscreen().catch(err => {
            console.log(`Error attempting to enable fullscreen: ${err.message}`);
        });
    } else {
        document.exitFullscreen();
    }
}

function handleVideoEnded() {
    playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
}

// Toggle View Mode
function toggleViewMode() {
    isVideoMode = !isVideoMode;
    
    if (isVideoMode) {
        // Switch to Video
        carouselSlides.parentElement.style.display = 'none';
        videoPlayer.style.display = 'block';
        toggleViewBtn.innerHTML = '<i class="fas fa-exchange-alt"></i><span>Switch to Images</span>';
        
        // Play video automatically
        demoVideo.play();
        playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
    } else {
        // Switch to Images
        carouselSlides.parentElement.style.display = 'block';
        videoPlayer.style.display = 'none';
        toggleViewBtn.innerHTML = '<i class="fas fa-exchange-alt"></i><span>Switch to Video</span>';
        
        // Pause video
        demoVideo.pause();
    }
}

// Close Project Modal
function closeProjectModal() {
    projectModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Pause video if playing
    demoVideo.pause();
    
    // Reset to image mode for next open
    isVideoMode = false;
}

// Auto-advance carousel
let carouselInterval;

function startCarouselAutoAdvance() {
    carouselInterval = setInterval(() => {
        if (projectModal.classList.contains('active') && !isVideoMode) {
            showNextSlide();
        }
    }, 5000); // Change slide every 5 seconds
}

function stopCarouselAutoAdvance() {
    clearInterval(carouselInterval);
}

// Add hover pause for carousel
projectModal.addEventListener('mouseenter', stopCarouselAutoAdvance);
projectModal.addEventListener('mouseleave', startCarouselAutoAdvance);

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    initProjectDemo();
    startCarouselAutoAdvance();
});
