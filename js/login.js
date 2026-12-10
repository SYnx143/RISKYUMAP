
document.getElementById("loginForm").addEventListener("submit", async function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    // ADMIN LOGIN
    if (email === "admin@uc.com" && password === "admin123") {

        localStorage.setItem("loggedIn", "true");
        localStorage.setItem("role", "admin");

        window.location.href = "admin-locations.html";
        return;
    }

    // GET REGISTERED USERS
    const users = JSON.parse(localStorage.getItem("resqmapUsers")) || [];

    // FIND USER BY EMAIL
    const user = users.find(account => account.email === email);

    if (!user) {
        message.textContent = "Email not found.";
        message.style.color = "red";
        return;
    }

    // HASH ENTERED PASSWORD
    const encodedPassword = new TextEncoder().encode(password);
    const hashBuffer = await crypto.subtle.digest("SHA-256", encodedPassword);

    const passwordHash = Array.from(new Uint8Array(hashBuffer))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");

    // CHECK PASSWORD
    if (passwordHash !== user.password) {
        message.textContent = "Incorrect password.";
        message.style.color = "red";
        return;
    }

    if (user.status !== "active") {
        message.textContent = "Your account is inactive.";
        message.style.color = "red";
        return;
    }

    // SUCCESSFUL USER LOGIN
    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("role", "user");

    localStorage.setItem("resqmapLoggedInUser", JSON.stringify({
        user_id: user.user_id,
        full_name: user.full_name,
        email: user.email,
        username: user.username,
        role: user.role
    }));

    window.location.href = "dashboard.html";

});
