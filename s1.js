function loginUser() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const message = document.getElementById("message");

    message.textContent = "";
    message.style.color = "red";

    if (email === "" || password === "") {
        message.textContent = "Please enter both fields!";
        return;
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!emailPattern.test(email)) {
        message.textContent = "Invalid email format!";
        return;
    }

    if (email === "user@gmail.com" && password === "123456") {
        message.style.color = "lightgreen";
        message.textContent = "Login successful! Redirecting...";

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1200);
    } else {
        message.textContent = "Incorrect email or password!";
    }
}