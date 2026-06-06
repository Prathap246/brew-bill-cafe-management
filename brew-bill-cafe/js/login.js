
// DOM ELEMENTS

const loginForm =
document.querySelector("#loginForm");

const usernameInput =
document.querySelector("#username");

const passwordInput =
document.querySelector("#password");

// LOGIN FUNCTIONALITY

loginForm.addEventListener("submit", (event) => {

    event.preventDefault();


    const username =
    usernameInput.value.trim();

    const password =
    passwordInput.value.trim();


    // HARDCODED CREDENTIALS
    if(
        username === "admin" &&
        password === "admin123"
    ){

        // SAVE LOGIN STATE
        localStorage.setItem(
            "isLoggedIn",
            "true"
        );


        // OPTIONAL USERNAME
        localStorage.setItem(
            "username",
            username
        );


        // SUCCESS TOAST
        showToast("Login successful");


        // REDIRECT
        setTimeout(() => {

            window.location.href =
            "billing.html";

        }, 1200);

    }else{

        showToast(
            "Invalid username or password",
            "error"
        );
    }

});