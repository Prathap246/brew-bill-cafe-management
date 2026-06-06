
const currentPage = window.location.pathname;


if(currentPage.includes("billing.html")){

    document
        .querySelector("#billingLink")
        .parentElement
        .classList.add("active");
}


if(currentPage.includes("orders.html")){

    document
        .querySelector("#ordersLink")
        .parentElement
        .classList.add("active");
}


if(currentPage.includes("dashboard.html")){

    document
        .querySelector("#dashboardLink")
        .parentElement
        .classList.add("active");
}

// LOGOUT FUNCTIONALITY

const logoutLink = document.querySelector("#logoutLink");

if(logoutLink){

    logoutLink.addEventListener("click", (event) => {

        event.preventDefault();

        const isConfirmed = confirm(
            "Are you sure you want to logout?"
        );

        if(!isConfirmed){
            return;
        }

        localStorage.clear();

        window.location.href = "billing.html";
    });

}
