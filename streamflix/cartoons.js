window.addEventListener('scroll', function() {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Filter function
        function filterCartoons(category) {
            // Update active button
            const buttons = document.querySelectorAll('.filter-btn');
            buttons.forEach(btn => btn.classList.remove('active'));
            
            // Find and activate the clicked button
            const activeBtn = Array.from(buttons).find(btn => 
                btn.getAttribute('onclick')?.includes(category)
            );
            if (activeBtn) activeBtn.classList.add('active');
            
            // Filter the cartoons
            const cards = document.querySelectorAll('.movie-card');
            
            cards.forEach(card => {
                if (category === 'all') {
                    card.style.display = 'block';
                } else {
                    const cardCategory = card.getAttribute('data-category');
                    if (cardCategory === category) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        }

        // Play button functionality
        document.querySelectorAll('.movie-action .fa-play').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const movieTitle = this.closest('.movie-card').querySelector('.movie-title').textContent;
                alert('Playing: ' + movieTitle);
            });
        });

        // Add to list functionality
        document.querySelectorAll('.movie-action .fa-plus').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                const movieTitle = this.closest('.movie-card').querySelector('.movie-title').textContent;
                alert('Added to My List: ' + movieTitle);
            });
        });

        // Movie card click
        document.querySelectorAll('.movie-card').forEach(card => {
            card.addEventListener('click', function() {
                const movieTitle = this.querySelector('.movie-title').textContent;
                alert('Opening: ' + movieTitle);
            });
        });