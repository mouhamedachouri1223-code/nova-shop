
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        const result = document.getElementById("contactResult");

        if (name.length < 3 || subject.length < 3 || message.length < 10) {
            result.textContent = "Please check your information.";
            result.className = "text-danger text-center";
            return;
        }

        const messages = JSON.parse(localStorage.getItem("messages")) || [];

        const newMessage = {
            id: Date.now(),
            name,
            email,
            subject,
            message,
            date: new Date().toLocaleString()
        };

        messages.push(newMessage);

        localStorage.setItem("messages", JSON.stringify(messages));

        result.textContent = "Your message has been sent successfully!";
        result.className = "text-success text-center";

        contactForm.reset();
    });
}
