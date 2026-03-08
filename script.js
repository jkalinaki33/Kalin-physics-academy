/* ===========================
   SIMPLE LOGIN SYSTEM
   =========================== */
function login() {

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    if (username === "" || password === "") {
        alert("Please enter both username and password.");
        return;
    }

    if (username === "student" && password === "1234") {
        alert("Login successful! Welcome to Sir Kalinaki Physics Academy.");
        window.location.href = "index.html";
    } else {
        alert("Invalid username or password. Please try again.");
    }
}



/* ===========================
   BOOK UNLOCK SYSTEM (PDF.JS VIEWER)
   =========================== */
function unlock(book) {

    let code = prompt("Enter the access code after subscription:");

    if (code === null) {
        return; // User cancelled
    }

    code = code.trim();

    if (code === "physics123") {
        alert("Access granted! Opening your book...");

        // Open the PDF in PDF.js viewer
        window.location.href = "viewer.html?book=" + book;

    } else {
        alert("Incorrect access code. Please subscribe to unlock the book.");
    }

}