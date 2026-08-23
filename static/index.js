  // Initialize AOS
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100
        });

        // Navbar scroll effect
        window.addEventListener('scroll', function() {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('navbar-scrolled');
            } else {
                navbar.classList.remove('navbar-scrolled');
            }
        });

        // Smooth scroll for anchor links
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
        
        document.querySelectorAll('.location-toggle-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                document.querySelectorAll('.location-toggle-btn').forEach(function (b) { b.classList.remove('active'); });
                this.classList.add('active');

                var loc = this.getAttribute('data-location');
                document.querySelectorAll('.location-packages').forEach(function (group) {
                    if (group.getAttribute('data-location-group') === loc) {
                        group.classList.remove('d-none');
                    } else {
                        group.classList.add('d-none');
                    }
                });
            });
        });
   