AOS.init({
  duration: 1000,
  once: true,
});

// ===== EMAILJS CONTACT FORM =====

emailjs.init({
    publicKey: "Q1pg3QTcBca1NyqRq",
});

const contactForm = document.getElementById("contact-form");
const sendButton = document.getElementById("send-button");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    sendButton.textContent = "Sending...";
    sendButton.disabled = true;

    emailjs.sendForm(
        "service_bycy0pf",
        "template_wo6vqmp",
        contactForm
    )
    .then(function () {
        alert("Message sent successfully! Thank you for contacting me.");

        contactForm.reset();

        sendButton.textContent = "Send Message";
        sendButton.disabled = false;
    })
    .catch(function (error) {
        console.error("EmailJS Error:", error);

        alert("Message could not be sent. Please try again.");

        sendButton.textContent = "Send Message";
        sendButton.disabled = false;
    });
});