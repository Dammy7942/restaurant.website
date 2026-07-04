
/* =========================
   NAVBAR SMOOTH SCROLL + OFFSET
========================= */
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();

    const id = this.getAttribute('href');
    const section = document.querySelector(id);

    if(section){
      const offset = 80; // height of header
      const position = section.offsetTop - offset;

      window.scrollTo({
        top: position,
        behavior: 'smooth'
      });
    }
  });
});


/* =========================
   CART SYSTEM
========================= */
let cart = [];
let total = 0;

const buttons = document.querySelectorAll('.card button');
const cartTotal = document.querySelector('.cart');
cartTotal.innerText = "Cart Total: ₦0";

buttons.forEach(btn => {
  btn.addEventListener('click', () => {

    const card = btn.parentElement;
    const name = card.querySelector('h3').innerText;
    const priceText = card.querySelector('p').innerText;
    const price = parseInt(priceText.replace(/[^\d]/g, ''));

    cart.push({ name, price });
    total += price;

    updateCart();
  });
});

function updateCart() {
  cartTotal.innerText = "Cart Total: ₦" + total;
}


/* =========================
   REMOVE LAST ITEM
========================= */
const removeBtn = document.createElement('button');
removeBtn.innerText = "Remove Last Item";
removeBtn.classList.add("action-btn");

document.querySelector('#menu').appendChild(removeBtn);

removeBtn.addEventListener('click', () => {
  if (cart.length > 0) {
    const removed = cart.pop();
    total -= removed.price;
    updateCart();
  }
});


/* =========================
   PAYMENT SYSTEM
========================= */
const payBtn = document.createElement('button');
payBtn.innerText = "Proceed to Payment";
payBtn.classList.add("action-btn");

document.querySelector('#menu').appendChild(payBtn);

payBtn.addEventListener('click', () => {
  if (total === 0) {
    alert("Your cart is empty!");
  } else {
    const method = prompt("Choose payment method:\n1. Transfer\n2. Cash on Delivery");

    if (method == "1") {
      alert("Send ₦" + total + " to:\nBank: Opay\nAccount: 09050385533\nName: Mama G Restaurant");
    } else if (method == "2") {
      alert("Order placed! Pay ₦" + total + " on delivery.");
    } else {
      alert("Invalid option");
    }
  }
});


/* =========================
   SOCIAL ICON LINKS (FIXED)
========================= */
document.querySelectorAll('.social i').forEach(icon => {
  icon.addEventListener('click', () => {

    if (icon.classList.contains('fa-facebook')) {
      window.open('https://facebook.com', '_blank');
    }
    if (icon.classList.contains('fa-instagram')) {
      window.open('https://instagram.com', '_blank');
    }
    if (icon.classList.contains('fa-linkedin')) {
      window.open('https://linkedin.com', '_blank');
    }
    if (icon.classList.contains('fa-twitter')) {
      window.open('https://twitter.com', '_blank');
    }
    if (icon.classList.contains('fa-tiktok')) {
      window.open('https://tiktok.com', '_blank');
    }

  });
});


/* =========================
   SCROLL ANIMATION
========================= */
const sections = document.querySelectorAll('section');

sections.forEach(sec => {
  sec.style.opacity = "0";
  sec.style.transform = "translateY(50px)";
  sec.style.transition = "0.6s ease";
});

window.addEventListener('scroll', () => {
  sections.forEach(sec => {
    const top = window.scrollY;
    const offset = sec.offsetTop - 300;
    const height = sec.offsetHeight;

    if (top > offset && top < offset + height) {
      sec.style.opacity = "1";
      sec.style.transform = "translateY(0)";
    }
  });

  document.querySelector("header").classList.toggle(
    "scrolled",
    window.scrollY > 50
  );
});
/* =========================
   HAMBURGER MENU TOGGLE
========================= */
const menuToggle = document.getElementById('menu-toggle');
const navbar = document.getElementById('navbar');

menuToggle.addEventListener('click', () => {
  navbar.classList.toggle('active');
});

/* CLOSE MENU WHEN CLICK LINK (MOBILE) */
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('active');
  });
});