const cards = document.querySelector("#cards");
const search=document.querySelector("#searchInput")
let products = localStorage.getItem("product") ? JSON.parse(localStorage.getItem("product")): []
let lastid = localStorage.getItem("lastid")? JSON.parse(localStorage.getItem("lastid")): 0
const read=()=>{
    cards.innerHTML = "";
if (cards) {
    products.forEach(product => {
        cards.innerHTML += `
            <div class="${product.category}" id="row${product.id}" style="background-color:palevioletred;width:250px ">
                <img src="${product.img}" alt="${product.name}" >
                <h3 >${product.name} </h3>
                 <form class="hide"> 
                <input type="text" name="" id="productName${product.id}" placeholder="Product Name" value="${product.name}" class="ProductName">
                </form>
                <h3>${product.price}$</h3>
                  <form class="hide" >
                    <input type="number" name="" id="newPrice${product.id}" placeholder="Price"  value="${product.price}"class="Productprice">
                </form>
                <h3 >${product.category} </h3>
                <form class="hide" >
                    <select name="" id="newCategory${product.id}" required class="productCategory" >
                    <option value="" >Category</option>
                    <option value="Perfume">Perfume</option>
                    <option value="Makeup">Makeup</option>
                    <option value="Skincare">Skincare</option>
                    </select>
                
                
              
</form>
                <button type="submit" onclick = "editt(${product.id},event)" class="editBtn " style="width: 50px; margin-top: 20px; height:40px; border:none;  border-radius: 10px;">edit </button>
                <button class="deleteBtn" style="width: 50px; margin-top: 20px; height:40px;border:none;  border-radius: 10px;"> delete</button>

            </div>
        `;
    });
}

}

const editt = (id, event) => {
    event.preventDefault();

    const card = document.querySelector(`#row${id}`);
    const oldTexts = card.querySelectorAll("h3");
    const forms = card.querySelectorAll("form.hide");
    if (oldTexts[0].style.display === "none") {
        const newName = document.querySelector(`#productName${id}`).value;
        const newPrice = document.querySelector(`#newPrice${id}`).value;
        const newCategory = document.querySelector(`#newCategory${id}`).value;
        for (let i = 0; i < products.length; i++) {
            if (products[i].id == id) {
                products[i].name = newName;
                products[i].price = newPrice;
                products[i].category = newCategory;
                break;
            }
        }
        localStorage.setItem("product", JSON.stringify(products));
        oldTexts.forEach(t => t.style.display = "block");
        forms.forEach(f => f.classList.remove("show"));

        read();

    } else {
        oldTexts.forEach(t => t.style.display = "none");
        forms.forEach(f => f.classList.add("show"));
    }
}
read()
const addNewProduct = document.querySelector(".addNewProduct")
const Productprice = document.querySelector(".Productprice")
const ProductName = document.querySelector(".ProductName")
const productCategory = document.querySelector(".productCategory")
const ImageURL=document.querySelector(".ImageURL")
if (addNewProduct) {
    addNewProduct.addEventListener("submit", (event) => {
        lastid++
        event.preventDefault();
        let newProduct = {
           id:lastid  ,
            name: ProductName.value,
            price: Productprice.value,
            category: productCategory.value,
            img: ImageURL.value
        };
       products.push(newProduct);
       localStorage.setItem("product", JSON.stringify(products))
       localStorage.setItem("lastid", JSON.stringify(lastid))
    ProductName.value = ""
    Productprice.value = ""
    productCategory.value = ""
    ImageURL.value=""
    });
   
}
 read()

if (searchInput) {
    searchInput.addEventListener("input", () => {
        let searchValue = searchInput.value.toLowerCase()
        cards.innerHTML = ""
        products.filter(product => product.name.toLowerCase().includes(searchValue))
            .forEach(product => {
                cards.innerHTML += `
                    <div class="${product.category}" style=" width:200px;height:300px">
                        <img src="${product.img}" alt="${product.name}">
                        <h3>${product.name}</h3>
                        <p>${product.price}</p>
                        <p>${product.category}</p>
                    </div>
                `;
            });
    });
}

const buttons = document.querySelectorAll(".filter button");
buttons.forEach(btn => {
    btn.addEventListener("click", () => {

        const cat = btn.dataset.cat;
        const allCards = document.querySelectorAll("#cards > div");

        allCards.forEach(card => {

            if (cat === "all") {
                card.classList.remove("hide");
             
            }

            if (card.classList.contains(cat)) {
                card.classList.remove("hide")
            } else {
                card.classList.add("hide")
            }
        })
    })
})


let left=document.querySelector("#left")
let right=document.querySelector("#right")
const slides =document.querySelectorAll(".slider .slide")
let count=0
left.addEventListener("click",()=>{
   if (count==4) {
    count=0
    
   }
   else{
    count++
   }
slides.forEach(slide => {
slide.style. transform= "translateX( calc("+ count+"*(-100% - 24px)))";
});
})
right.addEventListener("click",()=>{
   if (count==0) {
    count=4
   }
   else{
    count--
   }
slides.forEach(slide => {
slide.style. transform= "translateX( calc("+ count+"*(-100% - 24px)))";
});
})

// let left = document.querySelector("#left");
// let right = document.querySelector("#right");
// let count = 0;

// left.addEventListener("click", () => {
//     if (count === slides.length - 1) {
//         count = 0;
//     } else {
//         count++;
//     }

//     slidesContainer.style.transform = `translateX(calc(${count} * (-100% - 24px)))`;
// });

// right.addEventListener("click", () => {
//     if (count === 0) {
//         count = slides.length - 1;
//     } else {
//         count--;
//     }

//     slidesContainer.style.transform = `translateX(calc(${count} * (-100% - 24px)))`;
// });
