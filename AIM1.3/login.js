function login() {
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    // Demo login details
    if (email === "admin@example.com" && password === "12345") {
        localStorage.setItem("isLoggedIn", "true");
        window.location.href = "index.html"; // your dashboard page
    } else {
        alert("Invalid email or password");
    }
}