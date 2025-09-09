// GLOBAL HEADER
const openCartBtn = document.getElementById("open_shopping_dialog")
const closeCartBtn = document.getElementById("close_shopping_dialog")
const cartPage = document.getElementById("shopping_dialog")


openCartBtn.addEventListener("click", () => {
  cartPage.showModal()
})

closeCartBtn.addEventListener("click", () => {
  cartPage.close()
})

//ADD TO CART & REMOVE FROM CART

const productsOnCart = document.getElementById("products_to_purchase")
const topMessageText = document.querySelector("#top_message p")
const cartTotal = document.querySelector(".cart_total")


const checkOncartArr = () => {
  if (!("onCartArr" in window)) {
    // window.onCartArr = JSON.parse(localStorage.getItem("data"));
    console.log(window.onCartArr);
  }
  return window.onCartArr
}

const displayOnCart = () => {
  checkOncartArr()
  console.log(window.onCartArr)

  if (window.onCartArr.length === 0) {
    topMessageText.innerHTML = ""
    cartTotal.innerHTML = ""
    productsOnCart.innerHTML = `No Item on Cart`
    clearAll.parentElement.style.display = "none"
    return
  }
  
  clearAll.parentElement.style.display = "flex"
  topMessageText.innerHTML = `<p><i class="fa fa-check-square-o" aria-hidden="true"></i> Added to Cart</p>`
  cartTotal.innerHTML = (`<div id="total_div" class="total_div">Total: <span id="total">$1000</span></div>`)
  productsOnCart.innerHTML = ""

  window.onCartArr.forEach(({itemId, itemImg, itemName, itemPrice}) => {
    productsOnCart.innerHTML += (`
      <div id="${itemId}" class="purchase">
          <div id="purchase_img"><img src="${itemImg}" alt=""></div>
          <div id="purchase_detail">
              <h4>${itemName}</h4>
              <p>Color: <span>Red</span></p>
              <p>Size: <span>45</span></p>
              <div class="qty">QTY: <input type="number" id="qty" value="1"></div>
          </div>
          <div id="purchase_buy">
              <button id="remove_product" class="remove_product" onclick="removeCartItem(this)"><i class="fa fa-times" aria-hidden="true"></i></button>
              <p><span id="price">${itemPrice}</span></p>
          </div>
      </div>
      <hr id="line1">

      `)

  })
  
}

const clearAll = document.getElementById("clear_all")
  clearAll.addEventListener("click", () => {
    window.onCartArr = [];
    localStorage.removeItem("data");
    clearAll.parentElement.style.display = "none"
    window.location.href = `products.html`
    displayOnCart()
  })



const removeCartItem = (cancelBtn) => {
  const purchase = cancelBtn.closest(".purchase")
  checkOncartArr()
  window.onCartArr = window.onCartArr.filter((item) => item.itemId !== purchase.id);
  localStorage.setItem("data", JSON.stringify(window.onCartArr))

  displayOnCart()

  if (window.onCartArr.length === 0) {
    window.location.href = `products.html`
  } 
  // else {
  //   window.location.href = `productDetails.html`
  // }
}

checkOncartArr()
displayOnCart()












