let cart = [];

function toggleMenu() {
  document.getElementById("menu").classList.toggle("show");
}

function addToCart(product) {
  cart.push(product);
  document.getElementById("cartCount").innerText = "🛒 " + cart.length;
  alert(product + " added to cart");
}

function orderWhatsApp() {
  if (cart.length === 0) {
    alert("Your cart is empty");
    return;
  }

  let message = "Hello Finest Global Concepts,%0A%0A";
  message += "I would like to order:%0A";

  cart.forEach((item, i) => {
    message += (i + 1) + ". " + item + "%0A";
  });

  message += "%0ADelivery Address:%0A________";

  window.open("https://wa.me/2347039444110?text=" + message, "_blank");
} 

