function showPage(page) {
    const content = document.getElementById("content");

    switch (page) {
        case "home":
       
            content.innerHTML = "<h3> welcome to home</h3> ";
            break;

        case "dashboard":
            content.innerHTML = "<h3> welcome to Dashboard</h3>";
            break;

        case "leads":
            content.innerHTML = "<h3>welcome to Leads</h3>";
            break;

        case "client":
            content.innerHTML = "<h3>welcome to Client</h3>";
            break;

        case "hr":
            content.innerHTML = "<h3>welcome to HR</h3>";
            break;

        case "work":
            content.innerHTML = "<h3>welcome to Work</h3>";
            break;

        case "orders":
            content.innerHTML = "<h3>welcome to Orders</h3>";
            break;

        case "ticket":
            content.innerHTML = "<h3>welcome to Ticket</h3>";
            break;

        case "notice":
            content.innerHTML = "<h3>welcome to Noticeboard</h3>";
            break;

        case "report":
            content.innerHTML = "<h3>welcome to Report</h3>";
            break;

        case "settings":
            content.innerHTML = "<h3>welcome to Settings</h3>";
            break;

        default:
            content.innerHTML = "";
    }
}
function logout() {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "login.html";
}