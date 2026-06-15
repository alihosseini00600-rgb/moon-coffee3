let cart = {};

function updateCounters() {
document.querySelectorAll('[id^="count-"]').forEach(counter => {
counter.textContent = "0";
});

```
for (let name in cart) {
    let counter = document.getElementById("count-" + name);

    if (counter) {
        counter.textContent = cart[name].count;
    }
}
```

}

function updateCartUI() {

```
let cartBox = document.getElementById("cartBox");

cartBox.innerHTML = "";

let total = 0;

for (let name in cart) {

    let item = cart[name];

    total += item.count * item.price;

    cartBox.innerHTML += `
    <p>
        ${name} × ${item.count}
        = ${item.count * item.price} هزار تومان
    </p>
    `;
}

cartBox.innerHTML += `
<h3>جمع کل: ${total} هزار تومان</h3>
`;

updateCounters();
```

}

function addItem(name, price) {

```
if (!cart[name]) {
    cart[name] = {
        count: 0,
        price: price
    };
}

cart[name].count++;

updateCartUI();
```

}

function removeItem(name) {

```
if (cart[name]) {

    cart[name].count--;

    if (cart[name].count <= 0) {
        delete cart[name];
    }

    updateCartUI();
}
```

}

function submitOrder() {

```
if (Object.keys(cart).length === 0) {
    alert("سبد خرید خالیه!");
    return;
}

let text = "🌙 Moon Coffee\n\n";

let total = 0;

for (let name in cart) {

    let item = cart[name];

    text += `${name} × ${item.count}\n`;

    total += item.count * item.price;
}

text += `\nجمع کل: ${total} هزار تومان`;

const phone = "989911346590";

const url =
    `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

window.open(url, "_blank");
```

}

window.addEventListener("load", () => {

```
const loader = document.getElementById("loader");

if (loader) {
    setTimeout(() => {
        loader.style.display = "none";
    }, 800);
}
```

});

const clickSound = new Audio(
"https://www.soundjay.com/buttons/sounds/button-16.mp3"
);

document.addEventListener("click", function(e){

```
if(e.target.tagName === "BUTTON"){

    clickSound.currentTime = 0;
    clickSound.play();

}
});