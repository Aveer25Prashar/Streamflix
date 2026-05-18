window.addEventListener('scroll', function() {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        function clearList() {
            if(confirm('Are you sure you want to clear your entire list?')) {
                alert('My List cleared!');
            }
        }