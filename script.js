// Custom cursor
        const cursor = document.getElementById('cursor');
        const ring = document.getElementById('cursorRing');
        let mx = 0, my = 0, rx = 0, ry = 0;

        document.addEventListener('mousemove', e => {
            mx = e.clientX; my = e.clientY;
            cursor.style.transform = `translate(${mx - 6}px, ${my - 6}px)`;
        });

        function animateRing() {
            rx += (mx - rx) * 0.12;
            ry += (my - ry) * 0.12;
            ring.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
            requestAnimationFrame(animateRing);
        }
        animateRing();

        document.querySelectorAll('a, button, .project-card, .filter-btn').forEach(el => {
            el.addEventListener('mouseenter', () => {
                ring.style.width = '50px'; ring.style.height = '50px';
                cursor.style.transform += ' scale(1.5)';
            });
            el.addEventListener('mouseleave', () => {
                ring.style.width = '36px'; ring.style.height = '36px';
            });
        });

        // Scroll reveal
        const reveals = document.querySelectorAll('.reveal');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    setTimeout(() => entry.target.classList.add('visible'), i * 60);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
        reveals.forEach(el => observer.observe(el));

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', function () {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
            });
        });

        // Liquid glass tilt on cards
        document.querySelectorAll('.glass-heavy').forEach(card => {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                card.style.transform = `perspective(800px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-2px)`;
                card.style.boxShadow = `${-x * 20}px ${-y * 20}px 60px rgba(0,0,0,0.4), 0 0 40px rgba(0,245,255,0.05)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
                card.style.boxShadow = '';
            });
        });

        // Parallax on hero
        document.addEventListener('scroll', () => {
            const y = window.scrollY;
            const hero = document.getElementById('hero');
            if (hero) hero.style.transform = `translateY(${y * 0.3}px)`;
        });