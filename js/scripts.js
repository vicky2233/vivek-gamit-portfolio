// Initialize AOS animations
AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: true
});

// Smooth scrolling for navigation
document.querySelectorAll('.nav-list a, .hero-actions a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const target = document.querySelector(targetId);

        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70, // Adjust for header height
                behavior: 'smooth'
            });
        }
    });
});

// Typing Effect for Hero Subtitle
const text = "Software Test Automation Engineer";
const subtitleElement = document.querySelector('.hero-section .subtitle');
let index = 0;

if (subtitleElement) {
    subtitleElement.textContent = ''; // Clear initial text

    function typeWriter() {
        if (index < text.length) {
            subtitleElement.textContent += text.charAt(index);
            index++;
            setTimeout(typeWriter, 50); // Typing speed
        }
    }

    // Start typing after a short delay
    setTimeout(typeWriter, 500);
}

// Active Navigation Highlight & Scroll Progress
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-list a');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (current && link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });

    // Header Background on Scroll
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.style.boxShadow = "0 4px 6px -1px rgba(0,0,0,0.1)";
        header.style.background = "rgba(255, 255, 255, 0.98)";
    } else {
        header.style.boxShadow = "none";
        header.style.background = "rgba(255, 255, 255, 0.95)";
    }
});

// Contact Form Handling
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contact-form");

    if (form) {
        async function handleSubmit(event) {
            event.preventDefault();
            const status = document.getElementById("form-status");
            // Select button specifically within this form
            const btn = form.querySelector("button[type='submit']");
            const btnText = btn.querySelector("span");
            const btnIcon = btn.querySelector("i");
            const data = new FormData(event.target);

            // Set Loading State
            if (btn) btn.disabled = true;
            if (btnText) btnText.textContent = "Sending...";
            if (btnIcon) btnIcon.className = "fas fa-spinner fa-spin";

            fetch(event.target.action, {
                method: form.method,
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            }).then(response => {
                if (response.ok) {
                    status.innerHTML = "Message sent successfully!";
                    status.className = "form-status success";
                    form.reset();
                    // Refresh page after 2 seconds to clear fields and reset state
                    setTimeout(() => {
                        window.location.reload();
                    }, 2000);
                } else {
                    response.json().then(data => {
                        if (data.errors) {
                            status.innerHTML = data.errors.map(error => error.message).join(", ");
                        } else {
                            status.innerHTML = "Oops! There was a problem submitting your form";
                        }
                        status.className = "form-status error";
                    })
                }
            }).catch(error => {
                status.innerHTML = "Oops! There was a problem submitting your form";
                status.className = "form-status error";
            }).finally(() => {
                // Reset Button State
                if (btn) btn.disabled = false;
                if (btnText) btnText.textContent = "Send Message";
                if (btnIcon) btnIcon.className = "fas fa-paper-plane";

                // Clear status after 5 seconds
                setTimeout(() => {
                    status.innerHTML = "";
                    status.className = "form-status";
                }, 5000);
            });
        }

        form.addEventListener("submit", handleSubmit);
    }
});
