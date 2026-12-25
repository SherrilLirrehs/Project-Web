const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");
contactForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const subject = document.querySelector("#subject").value.trim();
    const message = document.querySelector("#message").value.trim();
    if (name === "" || email === "" || subject === "" || message === "") {
        formMessage.textContent = "Please fill in all fields.";
        return;
    }
    formMessage.textContent = "Thank you! Your message has been received.";
    contactForm.reset();
});