"use strict";

let shopping = document.querySelector(".bx-shopping-bag");
let cartBox = document.querySelector(".cart");
let closeCartBox = document.querySelector(".bx-x");

// open cart
shopping.addEventListener("click", (e) => {
  cartBox.classList.add("active");
});

// close cart
closeCartBox.addEventListener("click", (e) => {
  cartBox.classList.remove("active");
});
Ready();
function Ready() {
  let trash = document.querySelectorAll(".cart-remove");
  for (let i = 0; i < trash.length; i++) {
    trash[i].addEventListener("click", trashRemove);
  }
  let cartQuantity = document.querySelectorAll(".cart-quantity");
  for (let i = 0; i < trash.length; i++) {
    cartQuantity[i].addEventListener("change", changequantity);
  }
  let addCart = document.querySelectorAll(".add-cart");
  for (let i = 0; i < addCart.length; i++) {
    addCart[i].addEventListener("click", addCartFunction);
  }
}
function addCartFunction(e) {
  let cartParent = e.target.parentElement;
  let Name = cartParent.querySelector("h2").textContent;
  let imageSrc = cartParent.querySelector("img").src;
  let Price = cartParent.querySelector(".price").textContent;

  cartAddItem(Name, imageSrc, Price);
}

function cartAddItem(Name, imageSrc, Price) {
  let AddCartBox = document.createElement("div");
  AddCartBox.classList.add("cart-box");
  AddCartBox.innerHTML += `  
          <img src="${imageSrc}" alt="Massage" class="product-img" />
            <div class="detail-box">
              <h2 class="cart-product-title">${Name}</h2>
            <span class="cart-price">${Price}</span>
            <input type="number" value="1" class="cart-quantity">
            </div>
            <i class="bx bxs-trash-alt cart-remove"></i>
  `;
  let productCartTitle = document.querySelectorAll(".cart-product-title");
  for (let i = 0; i < productCartTitle.length; i++) {
    if (productCartTitle[i].textContent == Name) {
      alert("You have, allready added to your cart!");
      return;
    }
  }
  let Content = document.querySelector(".cart-content");

  Content.appendChild(AddCartBox);

  cartBox.classList.add("active");
  AddCartBox.querySelector(".cart-remove").addEventListener(
    "click",
    trashRemove
  );
  AddCartBox.querySelector(".cart-quantity").addEventListener(
    "click",
    changequantity
  );

  mathPlus();
}

//trash remove function
function trashRemove(e) {
  let trashParent = e.target.parentElement;
  trashParent.remove();
  mathPlus();
}

//change quantity function
function changequantity(e) {
  let cartQuantityValue = e.target;
  if (cartQuantityValue.value < 1) {
    cartQuantityValue.value = 1;
  }
  mathPlus();
}

//function totalmath
function mathPlus() {
  let cartContent = document.querySelector(".cart-content");
  let cartBoxes = cartContent.querySelectorAll(".cart-box");

  let total = 0;

  for (let i = 0; i < cartBoxes.length; i++) {
    let cartbox = cartBoxes[i];
    let price = cartbox.getElementsByClassName("cart-price")[0];
    let quantity = cartbox.getElementsByClassName("cart-quantity")[0];
    let priceMath = parseFloat(price.innerText.replace("$", ""));
    let quantityValue = quantity.value;
    total = total + priceMath * quantityValue;
  }
  total = Math.round(total * 100) / 100;
  document.getElementsByClassName("total-price")[0].innerText = "$" + total;
  console.log(total);
}
