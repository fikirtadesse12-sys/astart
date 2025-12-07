document.addEventListener('DOMContentLoaded', () => {
    const burger = document.getElementById('burger');
    const nav = document.getElementById('navLinks');

    burger.addEventListener('click', () => {
        // Toggle the 'nav-active' class on the nav links
        nav.classList.toggle('nav-active');
        // You could also add animation for the burger icon here
    });

    // Optional: Close menu when a link is clicked (for single-page navigation)
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('nav-active');
        });
    });
});
