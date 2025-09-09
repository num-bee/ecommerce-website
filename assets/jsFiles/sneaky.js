//HOMEPAGE SLIDER
const slides = document.querySelector('.slides');
const slideCount = document.querySelectorAll('.slide').length;
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let currentIndex = 0;

function updateSlider() {
  const offset = -currentIndex * 100;
  slides.style.transform = `translateX(${offset}%)`;

}

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex > 0) ? currentIndex - 1 : slideCount - 1;
  updateSlider();
});

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex < slideCount - 1) ? currentIndex + 1 : 0;
  updateSlider();
});

setInterval(() => {

    currentIndex = (currentIndex < slideCount - 1) ? currentIndex + 1 : 0;
    updateSlider();

}, 5000)


//HOMEPAGE PRODUCT LISTING 

const productLists = document.getElementById("product_lists");
const product = document.getElementById("product")
const productImg = document.getElementById("product_img")
const productInfo = document.getElementById("product_info")
const productPrice = document.getElementById("product_price")

const shopAll = document.getElementById("shopAll")


//Fetch Data and attach to pages

let productListToDisplay = []
let startingIndex = 0
let endingIndex = 0

fetch('https://fakestoreapi.com/products')
.then((res)=>res.json())
.then((data)=>{

    console.log(data)
    productListToDisplay = data

    startingIndex = Math.floor(Math.random() * (productListToDisplay.length - 8)) 
    endingIndex = startingIndex + 8
    console.log(startingIndex)
    console.log(endingIndex)

    displayProductList(productListToDisplay.slice(startingIndex, endingIndex))
    })



// Display Products on Homepage
const displayProductList = (toDisplay) => {
  toDisplay.forEach(({id, title, price, image}) => {
    
    productLists.innerHTML += (`
        <div id="product ${id}" class="product">
                <div class="product_img"><img src="${image}" alt=""><button id="q_view">Quick View</button></div>
                <div class="product_info" id="product_info">
                    <div id="product_name">${title.length > 20 ? title.slice(0, 20) + '...' : title}</div>
                    <div id="product_price">
                        <p>$${price}</p>
                    </div>
                </div>
        </div>
    `)

    const allProducts = document.querySelectorAll(".product")

    allProducts.forEach((item) => {
      item.addEventListener("click", () => {
        window.location.href = `productDetail.html?id=${item.id}`
      })
    })
  })
}


// Auto scroll Product List

const scrollAmount = 300;
setInterval(() => {
    productLists.scrollBy({
      left: scrollAmount,
      behavior: "smooth"
    });

}, 2000)



displayOnCart()

