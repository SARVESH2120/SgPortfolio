document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Dynamic Year for Footer
    const yearSpan = document.getElementById('year');
    yearSpan.textContent = new Date().getFullYear();

    // 2. Smooth Scrolling for Navigation
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Optional: Add a simple console greeting
    console.log("%c Welcome to the Retro Portfolio! ", "background: #222; color: #bada55; font-size: 20px");
});