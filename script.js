// script.js - simple javascript for the A.I Awareness website

// ---------- 1. Greeting on the home page ----------
// this only works on page1.html because only that page has id="greeting"
var greeting = document.getElementById("greeting");

if (greeting) {
    var hour = new Date().getHours();

    if (hour < 12) {
        greeting.innerHTML = "Good Morning! 👋";
    } else if (hour < 18) {
        greeting.innerHTML = "Good Afternoon! 👋";
    } else {
        greeting.innerHTML = "Good Evening! 👋";
    }
}

// ---------- 2. Highlight a box when mouse is over it ----------
// works on the A.I Concepts page and the Examples page
var boxes = document.querySelectorAll("section");

for (var i = 0; i < boxes.length; i++) {
    boxes[i].onmouseover = function () {
        this.classList.add("highlight");
    };
    boxes[i].onmouseout = function () {
        this.classList.remove("highlight");
    };
}

// ---------- 3. Sign up form checking ----------
var form = document.getElementById("signupForm");

if (form) {
    form.onsubmit = function (event) {
        // stop the page from reloading
        event.preventDefault();

        // get the values from the form
        var name = document.getElementById("name").value;
        var email = document.getElementById("email").value;
        var password = document.getElementById("password").value;
        var phone = document.getElementById("phone").value;
        var message = document.getElementById("message");

        // check each field one by one
        if (name == "") {
            message.innerHTML = "Please enter your name";
        } else if (email == "" || email.indexOf("@") == -1) {
            message.innerHTML = "Please enter a valid email";
        } else if (password.length < 6) {
            message.innerHTML = "Password must be at least 6 characters";
        } else if (phone.length != 10 || isNaN(phone)) {
            message.innerHTML = "Phone number must be 10 digits";
        } else {
            message.innerHTML = "";
            alert("Thank you " + name + "! You have signed up successfully.");
            form.reset();
        }
    };
}
