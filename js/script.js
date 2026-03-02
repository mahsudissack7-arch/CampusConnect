document.addEventListener("DOMContentLoaded", () => {

    // --- Mobile Menu Dropdown ---
    const menuIcon = document.getElementById('hamburger-menu');
    const navLinks = document.getElementById('navigation-links');

    if (menuIcon) {
        menuIcon.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // --- Task 1: Auto-playing Image Slider ---
    const allSlides = document.querySelectorAll('.slider-img');
    let slideIndex = 0;

    if (allSlides.length > 0) {
        allSlides[0].classList.add('show');
        
        setInterval(() => {
            allSlides[slideIndex].classList.remove('show');
            slideIndex = (slideIndex + 1) % allSlides.length;
            allSlides[slideIndex].classList.add('show');
        }, 4000); // Transitions every 4 seconds
    }

    // --- Task 3: Vanilla JavaScript Form Validation ---
    const registrationForm = document.getElementById('student-reg-form');
    
    if (registrationForm) {
        registrationForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Stop default submission

            const studentNo = document.getElementById('adm-input').value.trim();
            const studentName = document.getElementById('name-input').value.trim();
            const studentEmail = document.getElementById('email-input').value.trim();

            // Check if any fields are empty
            if (!studentNo || !studentName || !studentEmail) {
                alert("Validation Failed: Please fill out Admission Number, Name, and Email.");
                return;
            }

            // Check email format
            if (!studentEmail.includes("@") || !studentEmail.includes(".")) {
                alert("Validation Failed: The email address format is invalid.");
                return;
            }

            // If everything is correct, trigger the jQuery success animation
            displaySuccess();
            registrationForm.reset(); 
        });
    }
});

// --- Tasks 2 & 3: jQuery Functions ---
$(document).ready(function() {
    
    // Task 2: jQuery slideToggle() for the events page
    $('.expand-btn').on('click', function() {
        // Toggle the hidden info div above the clicked button
        $(this).prev('.hidden-details').slideToggle(350);
        
        // Update button text
        let currentText = $(this).text();
        $(this).text(currentText === "Show Details" ? "Hide Details" : "Show Details");
    });
});

// Task 3: Trigger jQuery fadeIn() for successful form submission
function displaySuccess() {
    $('#registration-success').fadeIn(600).delay(3500).fadeOut(600);
}