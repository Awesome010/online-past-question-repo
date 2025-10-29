document.getElementById("signupForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const errorDisplay = document.getElementById("error");

    if (password !== confirmPassword) {
        errorDisplay.textContent = "Passwords do not match!";
    } else {
        errorDisplay.textContent = "";
        alert("Signup successful!");
    }
});