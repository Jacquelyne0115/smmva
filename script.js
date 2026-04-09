// Simple Counter Animation for Stats
const counters = document.querySelectorAll('.counter');

const animateCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const speed = 200; // Change for faster/slower animation
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target + "+";
            }
        };
        updateCount();
    });
};

// Trigger animation when section is scrolled into view
window.addEventListener('scroll', () => {
    const statsSection = document.querySelector('.stats');
    const sectionPos = statsSection.getBoundingClientRect().top;
    const screenPos = window.innerHeight / 1.2;

    if (sectionPos < screenPos) {
        animateCounters();
    }
}, { once: true });



document.getElementById('portfolioContact').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Change button text to show activity
    const btn = this.querySelector('button');
    const originalText = btn.innerText;
    btn.innerText = "Sending...";
    
    // Simulate an API call
    setTimeout(() => {
        alert("Thank you! Your message has been sent successfully.");
        btn.innerText = originalText;
        this.reset();
    }, 1500);
});









document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        const imgSrc = this.querySelector('img').src;
        // You could integrate a library like Luminous or GLightbox here
        // For now, let's just open the image in a new tab for clarity
        window.open(imgSrc, '_blank');
    });
});