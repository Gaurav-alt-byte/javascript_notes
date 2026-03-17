let cart = document.getElementById("my_cart");
let product_list = document.getElementById("product-list");
let my_cart =[];

function update_info(my_cart)
{
    let total =0;
    let data_fragment = document.createDocumentFragment();
    cart.innerHTML="";
    my_cart.forEach((product) => {
        let product_name = product.getAttribute("data-name");
        let product_price = product.getAttribute("data-price");
        let new_product = document.createElement("li");
        new_product.innerHTML=`${product_name} - ${product_price}`;
        new_product.setAttribute("class" , "cart-item");
        total=total+parseInt(product_price);
        data_fragment.appendChild(new_product);
    });
    cart.appendChild(data_fragment);
    let total_price = document.createElement("h3");
    total_price.setAttribute("id","total-price");
    total_price.textContent=` total : ${total}$`;
    cart.appendChild(total_price);
}
update_info(my_cart);
product_list.addEventListener("click" , (e)=>{
    console.dir(e);
    e.preventDefault();
    let curr_product = e.target.closest(".add-btn");
    if(curr_product == null)
    {
        return;
    }
    my_cart.push(curr_product);
    update_info(my_cart);
});