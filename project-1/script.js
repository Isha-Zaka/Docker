const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const togglePasswordButton = document.getElementById("togglePassword");
const message = document.getElementById("message");

// Show or hide password
togglePasswordButton.addEventListener("click", function () {
    const passwordIsHidden = passwordInput.type === "password";

    passwordInput.type = passwordIsHidden ? "text" : "password";

    togglePasswordButton.textContent = passwordIsHidden
        ? "Hide"
        : "Show";
});

// Handle login form submission
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    message.className = "message";

    if (email === "" || password === "") {
        showMessage("Please enter your email and password.", "error");
        return;
    }

    if (password.length < 6) {
        showMessage(
            "Password must contain at least 6 characters.",
            "error"
        );

        return;
    }

    showMessage("Login successful!", "success");

    console.log({
        email: email,
        password: password
    });
});

function showMessage(text, type) {
    message.textContent = text;
    message.classList.add(type);
}