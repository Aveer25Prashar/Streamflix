window.addEventListener('scroll', function() {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        
        const filterButtons = document.querySelectorAll('.filter-btn');
        const movieCards = document.querySelectorAll('.movie-card');

        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');

                const selectedFilter = this.getAttribute('data-filter');

                movieCards.forEach(card => {
                    const categories = card.getAttribute('data-categories').split(' ');

                    if (selectedFilter === 'all') {
                        card.style.display = 'block';
                    } else if (categories.includes(selectedFilter)) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });