function router() {

const app = document.getElementById("app");

const hash = location.hash || "#home";

if(hash === "#home"){
app.innerHTML = `
<div class="container">
<h2>Welcome to Tech Store</h2>
<p>Explore our latest gadgets.</p>
</div>
`;
}

else if(hash === "#products"){

let cards = products.map(product => `
<div class="card">
<img src="${product.image}" loading="lazy">
<h3>${product.name}</h3>
<p>₹${product.price}</p>

<button onclick="viewProduct(${product.id})">
View Product
</button>
</div>
`).join("");

app.innerHTML = `
<div class="container">
<h2>Products</h2>
<div class="grid">
${cards}
</div>
</div>
`;
}

else if(hash.startsWith("#product/")){

const id = parseInt(hash.split("/")[1]);

const product = products.find(p => p.id === id);

app.innerHTML = `
<div class="container">
<div class="details">

<img src="${product.image}">

<h2>${product.name}</h2>

<h3>₹${product.price}</h3>

<p>${product.description}</p>

</div>
</div>
`;
}
}