const products = [
    { id: 1, name: "Laptop", category: "electronics", price: 999 },
    { id: 2, name: "T-Shirt", category: "clothing", price: 20 },
    { id: 3, name: "Headphones", category: "electronics", price: 150 },
    { id: 4, name: "Jeans", category: "clothing", price: 50 },
    { id: 5, name: "Smart Watch", category: "electronics", price: 250 }
];

let product_container = document.getElementById("product-container");
let all_btn = document.querySelectorAll(".btn.filter-btn");
let card_count  = document.getElementById("cart-count");
let cart_total = document.getElementById("cart-total");
renderdata(products,product_container);
all_btn.forEach((button) => {
    const category = button.getAttribute('data-category');
    button.addEventListener('click' , function(){
        let filtered_object = filter_function(category , products);
        renderdata(filtered_object , product_container);
        
    })
});

// helper

function renderdata(data , product_container)
{
    product_container.innerHTML = "";
    data.forEach((info) => {
        let card_container = document.createElement('div');
        card_container.innerHTML= `<div class="card">
        ${info.name} <br> ${info.price} <br> <button class="add-to-cart" value = "${info.price}">Add to cart</button>
    </div>`
        card_container.setAttribute("class","card");
        product_container.appendChild(card_container);
    });

    let add_btn = document.querySelectorAll(".add-to-cart")
    add_btn.forEach((btn) =>{
        btn.addEventListener('click' , function(){
            let current_count = parseInt(card_count.innerText);
            card_count.innerText = current_count+1;
            let item_price = parseInt(btn.value);
            let current_total = parseInt(cart_total.innerText);
            cart_total.innerText = current_total+item_price;
        })
    })
}

function filter_function(category , products)
{
    let filtered ;
    if(category === "all")
    {
        filtered = products.map((product) => {
            return {
                name : product.name,
                price : product.price
            };
        })
    }
    else if(category === "electronics")
    {
        filtered = products.filter((product) => {
            return product.category === "electronics";
        }).map((product) => {
            return {
                name : product.name,
                price : product.price
            };
        });
    }
    else
    {
        filtered = products.filter((product) =>
        {
            return product.category === "clothing";
        }).map((product) => {
            return {
                name : product.name,
                price : product.price,
            };
        });
    }
    return filtered;
}