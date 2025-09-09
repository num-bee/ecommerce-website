//PRODUCTS PAGE 

const itemsContainer = document.getElementById("item_container")
const item = document.getElementById("item")

itemsContainer.innerHTML = ""

const displayItemsList = (toDisplay) => {
  toDisplay.forEach(({id, category, image, price, title, description, rating: {rate}}) => {
    itemsContainer.innerHTML += (`
      <div id="item ${id}" class="item">
                   <div id="item_img" class="item_img"><img src="${image}" alt=""></div> 
                   <div id="item_info" class="item_info">
                        <div>
                          <p id="item_category">${category}</p>
                          <p id="item_rate"></p>
                        </div>
                        <p id="item_name">${title.length > 35 ? title.slice(0, 35) + '...' : title}</p>
                        <p id="item_description">${description.length > 50 ? description.slice(0, 60) + '...' : description}</p>
                        <p id="item_price">$${price}</p>
                   </div>
      </div>
      `)

      let allItems = document.querySelectorAll(".item")
      
      const starContainer = document.createElement("div")

      allItems.forEach((item) => {
        const itemRate = item.querySelector(".item div #item_rate")
        starContainer.innerHTML = ""
        for (let i = 0; i < Math.round(rate); i++) {
          const star = document.createElement("i")
          star.className = "fa fa-star"
          star.style.color = "gold"
          star.style.marginRight = "4px"
          starContainer.appendChild(star)
          itemRate.appendChild(starContainer)
        }

        item.addEventListener("click", () => {

          window.location.href = `productDetail.html?id=${item.id}`
        })
        
      })
      
  }) 
}

const searchDiv = document.getElementById("search_div")
const searchField = document.getElementById("search_field")
const searchBtn = document.getElementById("search")

searchBtn.addEventListener("click", () => {
  searchField.style.display = "block";
  searchBtn.style.display = "none";
})

searchDiv.style.display = "block"





fetch('https://fakestoreapi.com/products')
.then((res)=>res.json())
.then((data)=>{

    console.log(data)
    productListToDisplay = data
    displayItemsList(productListToDisplay);


    const filterResult = (val) => {
      itemsContainer.innerHTML = ""
      const filtered = productListToDisplay.filter(post => post.title.toLowerCase().includes(val.toLowerCase()))
      displayItemsList(filtered)
      return
    }
     
    searchField.addEventListener("input", () => {
      filterResult(searchField.value)
    })
    

    highRatedBtn.addEventListener("click", () => {
      itemsContainer.innerHTML = ""
      productListToDisplay.sort((a, b) => b.rating.rate - a.rating.rate)
      displayItemsList(productListToDisplay)
    })

    lowRatedBtn.addEventListener("click", () => {
      itemsContainer.innerHTML = ""
      productListToDisplay.sort((a, b) => a.rating.rate - b.rating.rate)
      displayItemsList(productListToDisplay)
    })



    let tab = {}

    const tabChange = () => {
      const clickedCategory = productListToDisplay.filter(({category}) => category === tab.category)
          itemsContainer.innerHTML = ""
          displayItemsList(clickedCategory)
    }

    
    menBtn.addEventListener("click", () => {
      tab.category = "men's clothing"
      tabChange()
    })

    womenBtn.addEventListener("click", () => {
      tab.category = "women's clothing"
      tabChange()
    })

    electBtn.addEventListener("click", () => {
      tab.category = "electronics"
      tabChange()
    })

    jewelBtn.addEventListener("click", () => {
      tab.category = "jewelery"
      tabChange()
    })

    allBtn.addEventListener("click", () => {
      itemsContainer.innerHTML = ""
      displayItemsList(productListToDisplay)
    })

    cheapBtn.addEventListener("click", () => {
      itemsContainer.innerHTML = ""
      productListToDisplay.sort((a, b) => a.price - b.price)
      displayItemsList(productListToDisplay)
    })

    costlyBtn.addEventListener("click", () => {
      itemsContainer.innerHTML = ""
      productListToDisplay.sort((a, b) => b.price - a.price)
      displayItemsList(productListToDisplay)
    })

    
  })

// Products Sort 




const menBtn = document.getElementById("men_category");
const womenBtn = document.getElementById("women_category");
const electBtn = document.getElementById("electronics_category");
const jewelBtn = document.getElementById("jewellery_category");
const allBtn = document.getElementById("all_category")

const cheapBtn = document.getElementById("cheapest");
const costlyBtn = document.getElementById("costliest");
const highRatedBtn = document.getElementById("high_rated");
const lowRatedBtn = document.getElementById("low_rated")

const categoryBtn = document.querySelectorAll(".category")

const catBtn = document.querySelectorAll(".cat_btn")

let btnIsClicked = false
catBtn.forEach((btn) => {

  btn.addEventListener("click", () => {

    catBtn.forEach((otherBtn) => {

      otherBtn.classList.remove("clicked")
    })

    btn.classList.add("clicked")
  })

})


// if (onCartArr.length > 0) {
//   displayOnCart()

// } else {
//   productsOnCart.innerHTML = `No Item on Cart`
//   topMessageText.innerHTML = ""
//   cartFooter.innerHTML = ""
// }

// displayOnCart()


