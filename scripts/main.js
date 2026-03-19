document.addEventListener('DOMContentLoaded', () => {
    /* ==========================================================================
       Mobile Menu Toggle
       ========================================================================== */
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-link');

    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu on link click
    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileBtn.querySelector('i').classList.remove('fa-times');
            mobileBtn.querySelector('i').classList.add('fa-bars');
        });
    });

    /* ==========================================================================
       Sticky Navbar & Active States Setup
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');

    // Add scroll event listener for navbar shadow
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* ==========================================================================
       Intersection Observer: Update Active Link & Play Animations
       ========================================================================== */
    const observerOptions = {
        root: null,
        rootMargin: '-50% 0px -50% 0px', // Trigger when section is in the middle of viewport
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Update active navigation link
                const currentId = entry.target.getAttribute('id');
                updateActiveLink(currentId);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    function updateActiveLink(id) {
        navLinksItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${id}`) {
                link.classList.add('active');
            }
        });
    }

    /* ==========================================================================
       Intersection Observer: Element Entrance Animations (.fade-in, etc.)
       ========================================================================== */
    const animObserverOptions = {
        root: null,
        rootMargin: '0px 0px -15% 0px', // Trigger slightly before element comes into view
        threshold: 0.1
    };

    const animObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target); // Play once
            }
        });
    }, animObserverOptions);

    const animatedElements = document.querySelectorAll('.fade-in, .fade-in-up, .slide-in');
    animatedElements.forEach(el => animObserver.observe(el));

    /* ==========================================================================
       Projects Auto-Scroll Carousel (Version Simple et Stable)
       ========================================================================== */
    const projectsGrid = document.querySelector('.projects-grid');
    let scrollInterval;
    let isHovered = false;

    if (projectsGrid) {
        const startScroll = () => {
            scrollInterval = setInterval(() => {
                if (!isHovered) {
                    projectsGrid.scrollLeft += 1;
                    
                    // Si on atteint la fin du conteneur, on retourne au début
                    if (projectsGrid.scrollLeft >= (projectsGrid.scrollWidth - projectsGrid.clientWidth - 1)) {
                        projectsGrid.scrollLeft = 0; 
                    }
                }
            }, 15);
        };

        startScroll();
        
        projectsGrid.addEventListener('mouseenter', () => isHovered = true);
        projectsGrid.addEventListener('mouseleave', () => isHovered = false);
        projectsGrid.addEventListener('touchstart', () => isHovered = true);
        projectsGrid.addEventListener('touchend', () => isHovered = false);
    }
});
