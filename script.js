function loginAPI(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = usersDB.find(
        u => u.username === username && u.password === password
      );

      if (user) {
        resolve({
          status: 200,
          message: "Login successful",
          user: { id: user.id, name: user.name, username: user.Username }
        });
      } else {
        reject({
          status: 401,
          message: "Invalid username or password",
        });
      }
    }, 500);
  });
}

function searchProductsAPI(searchText) {
  return productsDB.filter(product =>
    product.name.toLowerCase().includes(searchText.toLowerCase())
  );
}


function placeOrderAPI(userId, productIds) {
  const selectedProducts = productsDB.filter(p =>
    productIds.includes(p.id)
  );

  if (selectedProducts.length === 0) {
    return {
      status: 400,
      message: "No products selected",
    };
  }

  const total = selectedProducts.reduce(
    (sum, item) => sum + item.price,
    0
  );

  const order = {
    orderId: ordersDB.length + 1,
    userId,
    items: selectedProducts,
    total,
    date: new Date().toLocaleString()
  };

  ordersDB.push(order);

  return {
    status: 201,
    message: "Order placed successfully",
    order
  };
}
