
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

// REGISTER
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const message = document.getElementById("registerMessage");

        if (name.length < 3) {
            message.textContent = "Name must contain at least 3 characters.";
            message.className = "text-danger text-center";
            return;
        }

        if (password.length < 6) {
            message.textContent = "Password must contain at least 6 characters.";
            message.className = "text-danger text-center";
            return;
        }

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match.";
            message.className = "text-danger text-center";
            return;
        }

        const users = getUsers();

        if (users.some(user => user.email === email)) {
            message.textContent = "This email is already registered.";
            message.className = "text-danger text-center";
            return;
        }

        users.push({ name, email, password });

        localStorage.setItem("users", JSON.stringify(users));

        message.textContent = "Account created successfully!";
        message.className = "text-success text-center";

        registerForm.reset();
    });
}

// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;
        const message = document.getElementById("loginMessage");

        const user = getUsers().find(
            user => user.email === email && user.password === password
        );

        if (!user) {
            message.textContent = "Incorrect email or password.";
            message.className = "text-danger text-center";
            return;
        }

        sessionStorage.setItem("currentUser", JSON.stringify({
            name: user.name,
            email: user.email
        }));

        message.textContent = "Login successful!";
        message.className = "text-success text-center";

        setTimeout(() => {
            window.location.href = "index.html";
        }, 800);
    });
}
