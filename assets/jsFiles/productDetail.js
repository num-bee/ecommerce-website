const queryString = window.location.search
console.log(queryString)

const urlIdParam = new URLSearchParams(queryString)
const rawUrlId = urlIdParam.get("id")
const urlId = parseInt(rawUrlId?.match(/\d+/)[0], 10)
console.log(urlId)

const ProductDetailMainContainer = document.getElementById("product_detail_main_container")

fetch('https://fakestoreapi.com/products')
.then((res)=>res.json())
.then((data)=>{
    productListToDisplay = data
    console.log(productListToDisplay)
    displayProductDetail(productListToDisplay)

})

let onCartArr = JSON.parse(localStorage.getItem("data")) || []


let isClicked = false
const displayProductDetail = (toDisplay) => {
    ProductDetailMainContainer.innerHTML = ""

    toDisplay.forEach(({id, title, description, image, price, rating :{rate}}) => {
        
        if (id === urlId) {
            ProductDetailMainContainer.innerHTML += (`
                <div id="${id}" class="product_detail_container">
                    <div class="detail_left_tab">
                        <div class="left_img" id="left_img"><img src="${image}" alt=""></div>
                        <div class="left_img_txt">
                            <p>View More</p>
                            <p><a href="index.html">Sneaky</a> <a href="products.html">Products</a></p>
                        </div>
                    </div>
                    <div class="detail_right_tab">
                        <h2 class="detail_header" id="detail_header">${title}</h2>
                        <p class="detail_description" id="detail_description">${description}</p>
                        <p class="detail_price" id="detail_price">$${price}</p>
                        <div class="detail_rating" id="detail_rating">
                            
                        </div>
                        <button id="add_to_cart">Add to Cart <i class="fa fa-cart-plus" aria-hidden="true"></i></button>
                    </div>
                </div>
            `)

            const starContainer = document.createElement("div")
            const detailRating = document.querySelector(".product_detail_container .detail_right_tab #detail_rating")
            starContainer.innerHTML = ""
            for (let i = 0; i < Math.round(rate); i++) {
                const star = document.createElement("i")
                star.className = "fa fa-star"
                star.style.color = "black"
                star.style.marginRight = "4px"
                starContainer.appendChild(star)
                detailRating.appendChild(starContainer)
            }

            const productDetailContainer = document.querySelector(".product_detail_container")
            const addToCart = productDetailContainer.querySelector(".detail_right_tab #add_to_cart")

            alreadyAdded(addToCart)

            addToCart.addEventListener("click", () => {
                addToCartFunc()
                addToCart.innerHTML = `<i class="fa fa-cart-plus" aria-hidden="true"></i> Item Added`
            })

        }
        
    })
    
}


let purchaseSum = 0



const addToCartFunc = () => {
    
    const productDetailContainer = document.querySelector(".product_detail_container")
    const addToCart = productDetailContainer.querySelector(".detail_right_tab #add_to_cart")
    const purchaseId = productDetailContainer.id
    const purchaseImg = productDetailContainer.querySelector(".detail_left_tab .left_img img")
    const purchaseName = productDetailContainer.querySelector(".detail_right_tab .detail_header")
    const purchasePrice = productDetailContainer.querySelector(".detail_right_tab .detail_price")

    console.log(typeof purchaseId);
    let onCartObj = {
        itemId: purchaseId,
        itemImg: purchaseImg.src,
        itemName: purchaseName.innerHTML,
        itemPrice: purchasePrice.innerHTML,
    }

    const objExists = onCartArr.findIndex((item) => item.itemId === onCartObj.itemId);

    if (objExists === -1) {
        onCartArr.push(onCartObj)
    } else if (objExists !== -1) {
        addToCart.innerHTML = `<i class="fa fa-cart-plus" aria-hidden="true"></i> Item Added`;
    }

    window.onCartArr = [...onCartArr]


    localStorage.setItem("data", JSON.stringify(onCartArr))
    displayOnCart() 
}



const alreadyAdded = (addToCart) => {
    const ifAdded = onCartArr.find((item) => Number(item.itemId) === urlId);
    if (ifAdded) {
        addToCart.innerHTML = `<i class="fa fa-cart-plus" aria-hidden="true"></i> Item Added`;
    } else {
        addToCart.innerHTML = `Add to Cart <i class="fa fa-cart-plus" aria-hidden="true"></i>`
    }
};