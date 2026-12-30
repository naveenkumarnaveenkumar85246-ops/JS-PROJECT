
const foods = [
    {
        name: "Pizza",
        category: "Pizza",
        price: 199,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },
    {
        name: "Burger",
        category: "Burger",
        price: 99,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        name: "French Fries",
        category: "Burger",
        price: 79,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
    },
    {
        name: "Cold Drink",
        category: "Drinks",
        price: 49,
        image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=500"
    }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const container = document.getElementById("food-container");

// Display food items
function displayFood(items) {

    container.innerHTML = "";

    items.forEach(food => {

        container.innerHTML += `
            <div class="food-card">

                <img src="${food.image}" alt="${food.name}">

                <h3>${food.name}</h3>

                <p>Price: ₹${food.price}</p>

                <button onclick="addToCart('${food.name}')">
                    Add to Cart
                </button>

            </div>
        `;
    });
}

// Add food to cart
function addToCart(name) {

    const food = foods.find(item => item.name === name);

    const existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            name: food.name,
            price: food.price,
            quantity: 1
        });
    }

    updateCart();
}

// Display cart
function updateCart() {

    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        cartItems.innerHTML += `
            <p>
                ${item.name} -
                ₹${item.price} × ${item.quantity}

                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </p>
        `;
    });

    document.getElementById("total").textContent = total;

    localStorage.setItem("cart", JSON.stringify(cart));
}

// Remove food item
function removeItem(index) {

    cart.splice(index, 1);

    updateCart();
}

// Filter food categories
function filterFood(category) {

    if (category === "All") {
        displayFood(foods);
    } else {
        const result = foods.filter(
            food => food.category === category
        );

        displayFood(result);
    }
}

// Search food
document.getElementById("search").addEventListener(
    "input", function() {

        const value = this.value.toLowerCase();

        const result = foods.filter(food =>
            food.name.toLowerCase().includes(value)
        );

        displayFood(result);
    }
);

// Checkout
function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Your order has been placed successfully!");

    cart = [];

    updateCart();
}

// Initial display
displayFood(foods);
updateCart();
