var product1 = document.getElementById("Product1");
var product2 = document.getElementById("Product2");
var product3 = document.getElementById("Product3");
var btn = document.getElementById("btn");
var buy_button1 = document.getElementById("buy_button1");
var buy_button2 = document.getElementById("buy_button2");
var buy_button3 = document.getElementById("buy_button3");
var P_totalPrice = document.getElementById("total_price");
var added=document.getElementById("added_products");
var totalPrice = 0;
var price1 = parseFloat(product1.getAttribute("price"));
var price2 = parseFloat(product2.getAttribute("price"));
var price3 = parseFloat(product3.getAttribute("price"));

buy_button1.addEventListener("click", function(){
    btn.style.display = "block";
    added.innerHTML += product1.innerText + "<br>";
    totalPrice += price1;
})

buy_button2.addEventListener("click", function(){
    btn.style.display = "block";
    added.innerHTML += product2.innerText + "<br>";
    totalPrice += price2;
})

buy_button3.addEventListener("click", function(){
    btn.style.display = "block";
    added.innerHTML += product3.innerText + "<br>";
    totalPrice += price3;
})


btn.addEventListener("click", function(){
    P_totalPrice.innerHTML = "Total Price: $" + totalPrice;
})