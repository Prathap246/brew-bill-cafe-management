
// DOM ELEMENTS

const ordersContainer =
document.querySelector(".orders-container");

const searchInput =
document.querySelector("#searchOrder");

// APPLICATION STATE

let allOrders = [];

// LOAD ORDERS

async function loadOrders(){

    try{

        const response = await fetch(
            "http://localhost:8080/orders"
        );

        const orders = await response.json();

        allOrders = orders;

        renderOrders(allOrders);

    }catch(error){

        console.log(
            "Failed to load orders:",
            error
        );

        ordersContainer.innerHTML = `
        
            <div class="empty-orders">

                <h2>Failed to load orders</h2>

                <p>Please try again later.</p>

            </div>
        
        `;

        showToast(
            "Failed to load orders",
            "error"
        );
    }

}

// RENDER ORDERS

function renderOrders(orders){

    ordersContainer.innerHTML = "";


    // EMPTY STATE
    if(orders.length === 0){

        ordersContainer.innerHTML = `
        
            <div class="empty-orders">

                <h2>No Orders Yet</h2>

                <p>New orders will appear here</p>

            </div>
        
        `;

        return;
    }


    orders.forEach(order => {

        // CREATE ORDER CARD
        const orderCard =
        document.createElement("div");

        orderCard.classList.add("order-card");


        // CARD CONTENT
        orderCard.innerHTML = `
        
            <div class="order-details">

                <h3>Order ID: ${order.id}</h3>

                <p>

                    <strong>Product:</strong>
                    ${order.name}

                </p>

                <p>

                    <strong>Price:</strong>
                    ₹${order.price}

                </p>

            </div>
        
        `;


        // DELETE BUTTON
        const deleteButton =
        document.createElement("button");

        deleteButton.innerText = "Delete";

        deleteButton.classList.add(
            "delete-order-btn"
        );


        // DELETE ORDER
        deleteButton.addEventListener(
            "click",
            async () => {

                const isConfirmed = confirm(
                    "Are you sure you want to delete this order?"
                );

                if(!isConfirmed){
                    return;
                }


                try{

                    await fetch(
                        `http://localhost:8080/orders/${order.id}`,
                        {
                            method: "DELETE"
                        }
                    );


                    loadOrders();


                    showToast(
                        "Order deleted successfully"
                    );

                }catch(error){

                    console.log(
                        "Delete failed:",
                        error
                    );

                    showToast(
                        "Failed to delete order",
                        "error"
                    );
                }

            }
        );


        orderCard.appendChild(deleteButton);

        ordersContainer.appendChild(orderCard);

    });

}


// SEARCH FUNCTIONALITY

searchInput.addEventListener("input", () => {

    const searchValue =
    searchInput.value.trim();

    const filteredOrders =
    allOrders.filter(order =>

        order.id
            .toString()
            .includes(searchValue)

    );


    renderOrders(filteredOrders);

});

// INITIAL FUNCTION CALL

loadOrders();

