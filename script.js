// =========================
// PRODUCTS DATABASE
// =========================


const products = [

    {
        id:1,
        name:"Gaming Laptop",
        category:"Laptop",
        price:2500,
        oldPrice:2800,
        image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
        rating:5
    },


    {
        id:2,
        name:"Smart Phone",
        category:"Phone",
        price:1200,
        oldPrice:1500,
        image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
        rating:4
    },


    {
        id:3,
        name:"Gaming Mouse",
        category:"Gaming",
        price:150,
        oldPrice:200,
        image:"https://images.unsplash.com/photo-1527814050087-3793815479db",
        rating:5
    },


    {
        id:4,
        name:"Mechanical Keyboard",
        category:"Gaming",
        price:300,
        oldPrice:400,
        image:"https://images.unsplash.com/photo-1587829741301-dc798b83add3",
        rating:5
    },


    {
        id:5,
        name:"Wireless Headphones",
        category:"Accessories",
        price:250,
        oldPrice:350,
        image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
        rating:4
    },


    {
        id:6,
        name:"4K Monitor",
        category:"Accessories",
        price:900,
        oldPrice:1100,
        image:"https://images.unsplash.com/photo-1527443224154-c4a3942d3acf",
        rating:5
    },


    {
        id:7,
        name:"Web Camera",
        category:"Accessories",
        price:180,
        oldPrice:250,
        image:"https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04",
        rating:4
    },


    {
        id:8,
        name:"Bluetooth Speaker",
        category:"Accessories",
        price:220,
        oldPrice:300,
        image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1",
        rating:5
    }

];



// =========================
// VARIABLES
// =========================


let cart = JSON.parse(localStorage.getItem("cart")) || [];


// =========================
// DISPLAY PRODUCTS
// =========================


function displayProducts(items){


    const container =
    document.getElementById("productContainer");


    container.innerHTML="";


    if(items.length===0){

        container.innerHTML=
        `
        <p class="no-products">
        No products found
        </p>
        `;

        return;
    }



    items.forEach(product=>{


        container.innerHTML +=

        `

        <div class="product-card">


            <span class="discount">
                SALE
            </span>


            <button class="favorite">
                ❤
            </button>



            <img 
            class="product-image"
            src="${product.image}"
            >



            <div class="product-info">


                <h3>
                ${product.name}
                </h3>


                <p class="category">
                ${product.category}
                </p>



                <div class="rating">

                ${"★".repeat(product.rating)}

                <span>
                (${product.rating}/5)
                </span>

                </div>



                <div class="price">

                    <span class="current-price">
                    ${product.price} DT
                    </span>

                    <span class="old-price">
                    ${product.oldPrice} DT
                    </span>


                </div>



                <button 
                class="add-cart"
                onclick="addToCart(${product.id})">

                Add to cart

                </button>


            </div>


        </div>

        `;


    });


}



// =========================
// ADD TO CART
// =========================


function addToCart(id){


    let product =
    products.find(p=>p.id===id);



    let existing =
    cart.find(item=>item.id===id);



    if(existing){

        existing.quantity++;

    }

    else{


        cart.push({

            ...product,

            quantity:1

        });


    }



    saveCart();

    updateCart();


}




// =========================
// UPDATE CART
// =========================


function updateCart(){


    const cartItems =
    document.getElementById("cartItems");


    const cartCount =
    document.getElementById("cartCount");


    const cartTotal =
    document.getElementById("cartTotal");



    cartItems.innerHTML="";



    let total=0;

    let count=0;



    if(cart.length===0){


        cartItems.innerHTML=
        "<p>Your cart is empty</p>";


    }



    cart.forEach(item=>{


        total += item.price * item.quantity;

        count += item.quantity;



        cartItems.innerHTML +=


        `

        <div class="cart-item">


            <div>

                <h4>
                ${item.name}
                </h4>

                <p>
                ${item.price} DT
                </p>

            </div>



            <div class="quantity">


                <button onclick="changeQuantity(${item.id},-1)">
                -
                </button>


                ${item.quantity}


                <button onclick="changeQuantity(${item.id},1)">
                +
                </button>



                <button 
                class="remove"
                onclick="removeItem(${item.id})">

                X

                </button>


            </div>


        </div>

        `;


    });



    cartCount.innerText=count;

    cartTotal.innerText=
    total+" DT";


}



// =========================
// CHANGE QUANTITY
// =========================


function changeQuantity(id,value){


    let item =
    cart.find(p=>p.id===id);


    item.quantity += value;



    if(item.quantity<=0){

        cart =
        cart.filter(p=>p.id!==id);

    }



    saveCart();

    updateCart();


}




// =========================
// REMOVE PRODUCT
// =========================


function removeItem(id){


    cart =
    cart.filter(item=>item.id!==id);


    saveCart();

    updateCart();


}




// =========================
// SEARCH
// =========================


document
.getElementById("searchInput")
.addEventListener("input",function(){


    let value =
    this.value.toLowerCase();



    let filtered =
    products.filter(product=>

        product.name
        .toLowerCase()
        .includes(value)

    );



    displayProducts(filtered);



});




// =========================
// CATEGORY FILTER
// =========================


document
.getElementById("categoryFilter")
.addEventListener("change",function(){


    let category=this.value;



    if(category==="All"){

        displayProducts(products);

    }

    else{


        displayProducts(

            products.filter(
                p=>p.category===category
            )

        );


    }


});




// =========================
// DARK MODE
// =========================


document
.getElementById("darkModeBtn")
.addEventListener("click",()=>{


    document.body.classList.toggle("dark");


});




// =========================
// CART OPEN / CLOSE
// =========================


document
.getElementById("cartBtn")
.addEventListener("click",()=>{


    document
    .getElementById("cart")
    .classList.add("active");


});



document
.getElementById("closeCart")
.addEventListener("click",()=>{


    document
    .getElementById("cart")
    .classList.remove("active");


});




// =========================
// SAVE CART
// =========================


function saveCart(){


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


}



// =========================
// START WEBSITE
// =========================


displayProducts(products);

updateCart();