
// DOM ELEMENTS

const recentOrdersTable =
document.querySelector("#recentOrdersTable");

const ordersMessage =
document.getElementById("ordersMessage");

const searchInput =
document.getElementById("searchInput");

const totalRevenueText =
document.querySelector("#totalRevenue");

const totalOrdersText =
document.querySelector("#totalOrders");

const topProductText =
document.querySelector("#topProduct");


// MAIN FUNCTION

async function loadOrders() {

    // LOADING STATE
    ordersMessage.style.display = "block";

    ordersMessage.innerHTML = `
    
        <div class="spinner"></div>

        <h3>Loading Orders...</h3>

        <p>Please wait a moment</p>
    
    `;


    try{

        // FETCH ORDERS
        const response = await fetch(
            "http://localhost:8080/orders"
        );

        const orders = await response.json();


        // HIDE MESSAGE
        ordersMessage.style.display = "none";


        // SEARCH FILTER
        const searchValue =
        searchInput.value.toLowerCase();

        const filteredOrders = orders.filter(order => {

            return order.name
                .toLowerCase()
                .includes(searchValue);

        });


        // EMPTY STATE
        if(filteredOrders.length === 0){

            recentOrdersTable.innerHTML = "";

            ordersMessage.style.display = "block";

            ordersMessage.innerHTML = `
            
                <h3>No Orders Yet</h3>

                <p>New orders will appear here</p>
            
            `;


            // RESET DASHBOARD STATS
            totalRevenueText.innerText = "₹0";

            totalOrdersText.innerText = "0";

            topProductText.innerText = "-";

            return;
        }


        // CLEAR OLD TABLE ROWS
        recentOrdersTable.innerHTML = "";


        let totalRevenue = 0;

        const productCount = {};


        // LOOP THROUGH ORDERS
        filteredOrders.forEach(order => {

            totalRevenue += order.price;


            // COUNT PRODUCTS
            if(productCount[order.name]){

                productCount[order.name]++;

            }else{

                productCount[order.name] = 1;
            }


            // CREATE TABLE ROW
            const row = document.createElement("tr");

            row.innerHTML = `
            
                <td>${order.id}</td>

                <td>${order.name}</td>

                <td>₹${order.price}</td>

                <td>

                    <button class="delete-btn">
                        Delete
                    </button>

                </td>
            
            `;


            recentOrdersTable.appendChild(row);


            // DELETE BUTTON
            const deleteBtn =
            row.querySelector(".delete-btn");


            deleteBtn.addEventListener(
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

        });


        // FIND TOP PRODUCT
        let topProduct = "-";

        let maxCount = 0;


        for(let product in productCount){

            if(productCount[product] > maxCount){

                maxCount =
                productCount[product];

                topProduct = product;
            }
        }


        // UPDATE DASHBOARD STATS
        totalRevenueText.innerText =
        `₹${totalRevenue}`;

        totalOrdersText.innerText =
        filteredOrders.length;

        topProductText.innerText =
        topProduct;

    }catch(error){

        console.log(
            "Error loading orders:",
            error
        );


        // ERROR STATE
        recentOrdersTable.innerHTML = "";

        ordersMessage.style.display = "block";

        ordersMessage.innerHTML = `
        
            <h3>No Orders Yet</h3>

            <p>New orders will appear here</p>
        
        `;


        // RESET STATS
        totalRevenueText.innerText = "₹0";

        totalOrdersText.innerText = "0";

        topProductText.innerText = "-";


        showToast(
            "Failed to load orders",
            "error"
        );
    }
}

// EVENT LISTENERS

searchInput.addEventListener("input", () => {

    loadOrders();

});

// INITIAL FUNCTION CALL

loadOrders();
