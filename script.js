let total = 0;

function addToCart(name, price){

    const list = document.getElementById("cartList");

    const item = document.createElement("li");

    item.innerHTML = `${name} - ${price} DT`;

    list.appendChild(item);

    total += price;

    document.getElementById("total").innerText = total;
}