// Greeting function
function showGreeting() {
    var time = new Date().getHours();
    var greeting = "";
    if (time < 12) {
        greeting = "Good Morning! ☀️";
    } else if (time < 18) {
        greeting = "Good Afternoon! 🌤️";
    } else {
        greeting = "Good Evening! 🌙";
    }
    document.getElementById("greeting").innerHTML = greeting;
}

// When page loads
window.onload = function() {
    showGreeting();

    // Hamburger menu
    var hamburger = document.getElementById("hamburger");
    var navMenu = document.getElementById("nav-menu");
    hamburger.onclick = function() {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    };

    // Theme toggle
    var themeToggle = document.getElementById("theme-toggle");
    var themeIcon = document.getElementById("theme-icon");
    themeToggle.onclick = function() {
        document.body.classList.toggle("light-mode");
        if (document.body.classList.contains("light-mode")) {
            themeIcon.className = "fas fa-sun";
        } else {
            themeIcon.className = "fas fa-moon";
        }
    };

    // Form validation
    var form = document.getElementById("contact-form");
    form.onsubmit = function(e) {
        e.preventDefault();
        var name = document.getElementById("name").value;
        var email = document.getElementById("email").value;
        var message = document.getElementById("message").value;
        var nameError = document.getElementById("name-error");
        var emailError = document.getElementById("email-error");
        var messageError = document.getElementById("message-error");
        var successMsg = document.getElementById("success-message");
        nameError.innerHTML = "";
        emailError.innerHTML = "";
        messageError.innerHTML = "";
        successMsg.style.display = "none";
        var isValid = true;
        if (name.length < 2) {
            nameError.innerHTML = "Name must be at least 2 characters";
            isValid = false;
        }
        if (!email.includes("@")) {
            emailError.innerHTML = "Please enter a valid email";
            isValid = false;
        }
        if (message.length < 10) {
            messageError.innerHTML = "Message must be at least 10 characters";
            isValid = false;
        }
        if (isValid) {
            successMsg.innerHTML = "Thank you for your message!";
            successMsg.style.display = "block";
            form.reset();
        }
    };

    // Scroll to top when "Home" nav link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#home') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                history.replaceState(null, null, '#home');
            }
            if (this.getAttribute('href') === '#contact') {
                e.preventDefault();
                const contactSection = document.getElementById('contact');
                contactSection.scrollIntoView({ behavior: 'smooth' });
                history.replaceState(null, null, '#contact');
            }
        });
    });
};