 // Hamburger menu toggle
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Mobile submenu toggle
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('mobile-submenu-toggle') && window.innerWidth <= 768) {
                e.preventDefault();
                const navItem = e.target.closest('.nav-item');
                navItem.classList.toggle('active');
            }
        });

        // Close menu when clicking on nav links
        document.querySelectorAll('.nav-link, .submenu-link').forEach(link => {
            link.addEventListener('click', (e) => {
                if (!link.classList.contains('mobile-submenu-toggle')) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                    
                    // Close all mobile submenus
                    document.querySelectorAll('.nav-item').forEach(item => {
                        item.classList.remove('active');
                    });
                }
            });
        });

        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Content navigation
        const sections = document.querySelectorAll('.section');
        const navLinks = document.querySelectorAll('.nav-link, .submenu-link');

        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                const sectionId = link.getAttribute('data-section');
                if (sectionId) {
                    // Hide all sections
                    sections.forEach(section => section.classList.remove('active'));
                    
                    // Show target section
                    const targetSection = document.getElementById(sectionId);
                    if (targetSection) {
                        targetSection.classList.add('active');
                    }
                    
                    // Update active nav link
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                    
                    // Scroll to top
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
            });
        });
        

        // Set initial active link
        document.querySelector('.nav-link[data-section="home"]').classList.add('active');