
// --------------------------------------
// FASTAPI BACKEND URL
// --------------------------------------

const API_URL = "http://127.0.0.1:8000";


// --------------------------------------
// GET HTML ELEMENTS
// --------------------------------------

const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const message = document.getElementById("message");

const welcomeBox = document.getElementById("welcomeBox");
const welcomeMessage = document.getElementById("welcomeMessage");


// --------------------------------------
// SWITCH BETWEEN LOGIN AND SIGNUP
// --------------------------------------

loginTab.addEventListener("click", function () {

    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");

    loginTab.classList.add("active");
    signupTab.classList.remove("active");

    message.textContent = "";
});


signupTab.addEventListener("click", function () {

    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    signupTab.classList.add("active");
    loginTab.classList.remove("active");

    message.textContent = "";
});


// --------------------------------------
// DISPLAY ERROR OR SUCCESS MESSAGE
// --------------------------------------

function showMessage(text, type) {

    message.textContent = text;
    message.className = type;

}


// --------------------------------------
// SIGN UP
// CONNECTS TO FASTAPI /register
// --------------------------------------

signupForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const name = document.getElementById("signupName").value.trim();

    const email = document.getElementById("signupEmail").value.trim();

    const password = document.getElementById("signupPassword").value;

    if (name.length < 2 || password.length < 8) {
        showMessage("Enter a valid name and a password of at least 8 characters.", "error");
        return;
    }

    const signupButton = document.getElementById("signupButton");

    signupButton.disabled = true;
    signupButton.textContent = "Creating account...";

    try {

        // SEND DATA TO FASTAPI BACKEND
        const response = await fetch(`${API_URL}/register`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name,
                email: email,
                password: password
            })

        });


        const data = await response.json();


        // CHECK IF REGISTRATION WAS SUCCESSFUL
        if (!response.ok) {

            throw new Error(
                typeof data.detail === "string"
                    ? data.detail
                    : "Registration failed. Check your details."
            );

        }


        showMessage(
            "Account created successfully! You can now login.",
            "success"
        );

        signupForm.reset();

        // Switch to login form
        loginForm.classList.remove("hidden");
        signupForm.classList.add("hidden");

        loginTab.classList.add("active");
        signupTab.classList.remove("active");

        document.getElementById("loginEmail").value = email;


    } catch (error) {

        showMessage(
            error instanceof TypeError
                ? "Cannot connect to FastAPI. Check that your backend is running."
                : error.message,
            "error"
        );

    } finally {

        signupButton.disabled = false;
        signupButton.textContent = "Create Account";

    }

});


// --------------------------------------
// LOGIN
// CONNECTS TO FASTAPI /login
// --------------------------------------

loginForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();

    const password = document.getElementById("loginPassword").value;

    const loginButton = document.getElementById("loginButton");

    loginButton.disabled = true;
    loginButton.textContent = "Logging in...";

    try {

        // SEND LOGIN DETAILS TO FASTAPI
        const response = await fetch(`${API_URL}/login`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email: email,
                password: password
            })

        });


        const data = await response.json();


        // CHECK LOGIN RESPONSE
        if (!response.ok) {

            throw new Error(
                typeof data.detail === "string"
                    ? data.detail
                    : "Invalid email or password."
            );

        }


        // SAVE THE DEMO TOKEN FOR THIS BROWSER SESSION
        // Your current backend returns user_id_<id>, not a JWT.
        sessionStorage.setItem("access_token", data.access_token);


        // HIDE THE FORMS
        loginForm.classList.add("hidden");
        signupForm.classList.add("hidden");

        loginTab.classList.add("hidden");
        signupTab.classList.add("hidden");


        // SHOW SUCCESS MESSAGE
        welcomeBox.classList.remove("hidden");

        welcomeMessage.textContent =
            `Welcome! You have successfully logged in with ${email}.`;


    } catch (error) {

        showMessage(
            error instanceof TypeError
                ? "Cannot connect to FastAPI. Check that your backend is running."
                : error.message,
            "error"
        );

    } finally {

        loginButton.disabled = false;
        loginButton.textContent = "Login";

    }

});


// --------------------------------------
// LOGOUT
// --------------------------------------

document.getElementById("logoutButton").addEventListener("click", function () {

    sessionStorage.removeItem("access_token");

    welcomeBox.classList.add("hidden");

    loginTab.classList.remove("hidden");
    signupTab.classList.remove("hidden");

    loginForm.reset();

    loginForm.classList.remove("hidden");

    signupForm.classList.add("hidden");

    loginTab.classList.add("active");
    signupTab.classList.remove("active");

    message.textContent = "";

});
