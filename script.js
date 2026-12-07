
function toggleMenu() {
    const navMenu = document.getElementById("navMenu");
    navMenu.classList.toggle("active");
}

// Close mobile menu after clicking a link
document.querySelectorAll("#navMenu a").forEach(function(link) {
    link.addEventListener("click", function() {
        document.getElementById("navMenu").classList.remove("active");
    });
});

// Admission form WhatsApp integration
document.getElementById("admissionForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const phone = document.getElementById("studentPhone").value.trim();
    const course = document.getElementById("courseName").value;
    const message = document.getElementById("studentMessage").value.trim();

    if (!name || !phone || !course) {
        alert("Please fill all required fields.");
        return;
    }

    if (!/^[0-9+\-\s()]{7,15}$/.test(phone)) {
        alert("Please enter a valid mobile number.");
        return;
    }

    const whatsappNumber = "919634540402";

    const whatsappMessage =
        "Hello HCL Computer Coaching Center!\n\n" +
        "Admission Enquiry\n" +
        "Name: " + name + "\n" +
        "Mobile: " + phone + "\n" +
        "Course: " + course + "\n" +
        "Message: " + (message || "Not provided");

    const whatsappURL =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank");
});
