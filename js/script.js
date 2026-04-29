// FAQ Accordion
document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const item = button.parentElement;
        const answer = item.querySelector('.faq-answer');
        const icon = button.querySelector('.faq-icon');
        const isExpanded = button.getAttribute('aria-expanded') === 'true';

        // Close all other FAQs
        document.querySelectorAll('.faq-answer').forEach(ans => {
            if (ans !== answer) {
                ans.style.display = 'none';
                ans.previousElementSibling.setAttribute('aria-expanded', 'false');
                ans.previousElementSibling.querySelector('.faq-icon').style.transform = 'rotate(0deg)';
            }
        });

        // Toggle current FAQ
        if (isExpanded) {
            answer.style.display = 'none';
            button.setAttribute('aria-expanded', 'false');
            icon.style.transform = 'rotate(0deg)';
        } else {
            answer.style.display = 'block';
            button.setAttribute('aria-expanded', 'true');
            icon.style.transform = 'rotate(45deg)';
        }
    });
});

// Smooth scrolling for anchor links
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

// Floating CTA visibility
window.addEventListener('scroll', () => {
    const floatingCta = document.getElementById('floatingCta');
    if (window.scrollY > 500) {
        floatingCta.style.opacity = '1';
        floatingCta.style.transform = 'translateY(0)';
    } else {
        floatingCta.style.opacity = '0';
        floatingCta.style.transform = 'translateY(20px)';
    }
});

// Initialize floating CTA as hidden
document.addEventListener('DOMContentLoaded', () => {
    const floatingCta = document.getElementById('floatingCta');
    floatingCta.style.opacity = '0';
    floatingCta.style.transform = 'translateY(20px)';
    floatingCta.style.transition = 'all 0.3s ease';
});