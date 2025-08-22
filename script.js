function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;
  let error = document.getElementById("loginError");

  if (user === "admin" && pass === "admin@123") {
    document.getElementById("stock").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
    loadProducts();
  } else {
    error.textContent = "Invalid user or password!";
  }
}


function addProduct() {
  let name = document.getElementById("productName").value;
  let price = document.getElementById("productPrice").value;
  let stock = document.getElementById("productStock").value;
  let desc = document.getElementById("productDescription").value;
  let error = document.getElementById("productError");

  if (!name || !price || !stock || !desc) {
    error.textContent = "Fill all fields!";
    return;
  }

  let product = { name, price, stock, desc };

  let products = JSON.parse(localStorage.getItem("products")) || [];
  products.push(product);
  localStorage.setItem("products", JSON.stringify(products));

  document.getElementById("productName").value = "";
  document.getElementById("productPrice").value = "";
  document.getElementById("productStock").value = "";
  document.getElementById("productDescription").value = "";
  error.textContent = "";

  loadProducts();
}


function loadProducts() {
  let products = JSON.parse(localStorage.getItem("products")) || [];
  let table = document.getElementById("productTable");
  table.innerHTML = "";

  products.forEach(p => {
    table.innerHTML += `<tr>
      <td>${p.name}</td>
      <td>${p.price}</td>
      <td>${p.stock}</td>
      <td>${p.desc}</td>
    </tr>`;
  });

  document.getElementById("totalProducts").textContent = products.length;

}

// localStorage.clear()
