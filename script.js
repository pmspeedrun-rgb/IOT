document.addEventListener('DOMContentLoaded', () => {
    // Custom Cursor
    const cursor = document.querySelector('.cursor-glow');
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Scroll Reveal Animation
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Select elements to animate
    const animateElements = document.querySelectorAll('.feature-card, .service-item, .contact-box, .section-header');

    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Mobile Menu (Simple Toggle)
    // Note: For a full production site, you'd want a more robust overlay menu.
    // This is a placeholder for the logic.
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            // Toggle logic for mobile menu visibility
            // For this static demo, we'll just log it or add a class if we had mobile styles ready
            console.log('Mobile menu toggled');
        });
    }

    // Contact Form Handling
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simulate form submission
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;

            btn.innerText = 'Sending...';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerText = 'Message Sent!';
                btn.style.background = 'var(--accent-cyan)';

                // Reset form
                contactForm.reset();

                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.disabled = false;
                    btn.style.background = ''; // Revert to original gradient
                }, 3000);
            }, 1500);
        });
    }

    // Blog Logic
    const blogGrid = document.getElementById('blog-grid');
    const articleContainer = document.getElementById('article-container');

    if (blogGrid || articleContainer) {
        fetch('blog.json')
            .then(response => response.json())
            .then(posts => {
                // Render Blog List
                if (blogGrid) {
                    blogGrid.innerHTML = posts.map(post => `
                        <div class="feature-card glass" style="cursor: pointer;" onclick="window.location.href='post.html?id=${post.id}'">
                            <div class="icon-wrapper" style="width: 100%; height: 200px; margin-bottom: 1rem; overflow: hidden; border-radius: 10px;">
                                <img src="${post.image}" alt="${post.title}" style="width: 100%; height: 100%; object-fit: cover;">
                            </div>
                            <span style="color: var(--accent-cyan); font-size: 0.8rem; text-transform: uppercase; letter-spacing: 1px;">${post.date}</span>
                            <h3 style="margin-top: 0.5rem;">${post.title}</h3>
                            <p>${post.summary}</p>
                            <span class="text-link">Read Article &rarr;</span>
                        </div>
                    `).join('');
                }

                // Render Single Article
                if (articleContainer) {
                    const urlParams = new URLSearchParams(window.location.search);
                    const postId = urlParams.get('id');
                    const post = posts.find(p => p.id === postId);

                    if (post) {
                        document.title = `${post.title} | Aether IoT`;
                        articleContainer.innerHTML = `
                            <div style="width: 100%; height: 300px; overflow: hidden; border-radius: 20px; margin-bottom: 2rem;">
                                <img src="${post.image}" alt="${post.title}" style="width: 100%; height: 100%; object-fit: cover;">
                            </div>
                            <span class="article-meta">${post.date}</span>
                            <h1 class="gradient-text" style="font-size: 2.5rem; margin-bottom: 1.5rem;">${post.title}</h1>
                            <div class="article-content">
                                ${post.content}
                            </div>
                        `;
                    } else {
                        articleContainer.innerHTML = '<div style="text-align: center; padding: 2rem;">Article not found. <a href="blog.html" class="text-link">Go back</a></div>';
                    }
                }
            })
            .catch(error => {
                console.error('Error loading blog posts:', error);
                if (blogGrid) blogGrid.innerHTML = '<p>Failed to load articles.</p>';
            });
    }
});
