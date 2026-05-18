function createFloatingSymbols() {
            const container = document.getElementById('bgSymbols');
            for (let i = 0; i < 20; i++) {
                const span = document.createElement('span');
                span.textContent = 'S';
                span.style.left = Math.random() * 100 + '%';
                span.style.animationDelay = Math.random() * 20 + 's';
                span.style.fontSize = (20 + Math.random() * 60) + 'px';
                span.style.opacity = 0.1 + Math.random() * 0.2;
                container.appendChild(span);
            }
        }

        window.onload = createFloatingSymbols;