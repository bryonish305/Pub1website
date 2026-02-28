document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenuClose = document.getElementById('mobile-menu-close');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

    if (mobileMenuToggle && mobileMenuOverlay) {
        mobileMenuToggle.addEventListener('click', (e) => {
            e.preventDefault();
            mobileMenuOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
        });
    }

    if (mobileMenuClose && mobileMenuOverlay) {
        mobileMenuClose.addEventListener('click', () => {
            mobileMenuOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    }

    // Close menu when a link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuOverlay.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    // Sticky Navbar Scroll Effect (Optional, but kept for polish)
    const navbarPill = document.querySelector('.navbar-pill');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbarPill.style.background = "rgba(20, 16, 26, 0.95)";
            navbarPill.style.boxShadow = "0 15px 40px rgba(0, 0, 0, 0.6)";
        } else {
            navbarPill.style.background = "rgba(20, 16, 26, 0.8)";
            navbarPill.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.4)";
        }
    });
});
