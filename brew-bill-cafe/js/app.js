
// DOM ELEMENTS

const addButtons = document.querySelectorAll(".product-card button");

const cartItems = document.querySelector(".cart-items");

const totalText = document.querySelector(".cart-section h3");

const clearCartButton = document.querySelector(".clear-cart-btn");

const checkOutButton = document.querySelector(".checkout-btn");

const modalOverlay = document.querySelector(".modal-overlay");

const modalTotal = document.querySelector(".modal-total");

const closeModalButton = document.querySelector(".close-model-btn");

// APPLICATION STATE

let total = 0;

const savedCart = JSON.parse(
    localStorage.getItem("cart")
);

const cart = savedCart || [];

// INITIAL FUNCTION CALL


renderCart();

// RENDER CART


function renderCart(){

    cartItems.innerHTML = "";

    total = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;

        // CREATE CART ROW
        const cartRow = document.createElement("div");

        cartRow.classList.add("cart-row");


        // ITEM TEXT
        const itemText = document.createElement("p");

        itemText.innerText =
        `${item.name} x${item.quantity} - ₹${item.price * item.quantity}`;


        // REMOVE BUTTON
        const removeButton = document.createElement("button");

        removeButton.innerText = "❌";


        // REMOVE ITEM
        removeButton.addEventListener("click", () => {

            item.quantity--;

            if(item.quantity <= 0){

                const itemIndex = cart.indexOf(item);

                cart.splice(itemIndex, 1);
            }

            renderCart();

        });


        cartRow.appendChild(itemText);

        cartRow.appendChild(removeButton);

        cartItems.appendChild(cartRow);

    });


    // UPDATE TOTAL
    totalText.innerText = `Total: ₹${total}`;


    // SAVE CART
    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );
}

// ADD PRODUCT TO CART

addButtons.forEach(button => {

    button.addEventListener("click", () => {

        const productCard = button.parentElement;

        const productName =
        productCard.querySelector("h3").innerText;

        const productPrice =
        productCard.querySelector("p").innerText;

        const numericPrice =
        parseFloat(productPrice.replace("₹", ""));


        // CHECK EXISTING ITEM
        const existingItem = cart.find(item =>

            item.name === productName

        );


        if(existingItem){

            existingItem.quantity++;

        }else{

            cart.push({

                name: productName,

                price: numericPrice,

                quantity: 1
            });
        }


        renderCart();

        showToast(`${productName} added to cart`);

    });

});

// CLEAR CART

clearCartButton.addEventListener("click", () => {

    cart.length = 0;

    renderCart();

    showToast("Cart cleared");

});

// CHECKOUT

checkOutButton.addEventListener("click", async () => {

    // EMPTY CART VALIDATION
    if(cart.length === 0){

        showToast("Cart is empty", "error");

        return;
    }


    try{

        // SAVE ALL ITEMS
        for(const item of cart){

            const order = {

                id: Date.now() + Math.random(),

                name: item.name,

                price: item.price
            };


            await fetch(
                "http://localhost:8080/orders",
                {

                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(order)
                }
            );

        }


        // SHOW MODAL
        modalOverlay.style.display = "flex";

        modalTotal.innerText = `Total : ₹${total}`;


        // SUCCESS TOAST
        showToast("Order placed successfully");


        // CLEAR CART
        cart.length = 0;

        renderCart();


        // REDIRECT
        setTimeout(() => {

            window.location.href =
            "dashboard.html";

        }, 1500);

    }catch(error){

        console.log(error);

        showToast(
            "Failed to place order",
            "error"
        );
    }

});

// CLOSE MODAL

closeModalButton.addEventListener("click", () => {

    modalOverlay.style.display = "none";

});
