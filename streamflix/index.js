dow.addEventListener('scroll', function() {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

       
        document.querySelectorAll('.movie-card').forEach(card => {
            card.addEventListener('click', function() {
                const title = this.querySelector('.movie-title').textContent;
                alert('Opening: ' + title);
            });
        });

        // Play button handler
        document.querySelectorAll('.btn-primary, .movie-action .fa-play').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                alert('Starting playback...');
            });win
        });

        // Add to list handler
        document.querySelectorAll('.movie-action .fa-plus').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                alert('Added to My List');
            });
        });