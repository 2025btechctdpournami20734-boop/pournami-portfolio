// Unit 3: Alert message on page load
function showWelcomeAlert() {
    alert("Welcome to Pournami's portfolio website!");
}

// Unit 3: Button click message
function showClickMessage() {
    alert("Thanks for clicking! You're awesome!");
}

// Unit 3: Form validation (name not empty, email contains @)
function validateContactForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;
    
    let isValid = true;
    
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("msgError").innerHTML = "";
    
    if (name.trim() == "") {
        document.getElementById("nameError").innerHTML = "❌ Name is required";
        isValid = false;
    }
    
    if (email.trim() == "") {
        document.getElementById("emailError").innerHTML = "❌ Email is required";
        isValid = false;
    } else if (!email.includes("@")) {
        document.getElementById("emailError").innerHTML = "❌ Email must contain '@' symbol";
        isValid = false;
    }
    
    if (message.trim() == "") {
        document.getElementById("msgError").innerHTML = "❌ Message is required";
        isValid = false;
    }
    
    if (isValid) {
        alert("Form submitted successfully!");
    }
    
    return isValid;
}