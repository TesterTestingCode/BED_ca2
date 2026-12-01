document.addEventListener("DOMContentLoaded", function () {
  const token = localStorage.getItem("token");

  // Check if user is logged in
  if (!token) {
    window.location.href = "login.html";
    return;
  }

  const callback = (responseStatus, responseData) => {

    const shop = document.getElementById("shop");
    responseData.forEach((item) => {
      const displayItem = document.createElement("div");
      displayItem.className = "col-lg-4 p-2 col-md-3";
      displayItem.innerHTML = `
        <div class="card p-3">
            <p>Shop Item ID: ${item.id}</p>
            <p>Item Name: ${item.name}</p>
            <p>Price: $${item.price}</p>
            <p>Modifier: ${item.modifier}</p>
            <button type="submit" class="btn btn-primary btn-block mb-4" onclick='buyItem(${item.id})'>Buy</button>
        </div>
        `;
      shop.appendChild(displayItem);
    });
  };

  fetchMethod(currentUrl + "/api/shops", callback);


})

function buyItem(item_id) {

  const token = localStorage.getItem("token");

  // Check if user is logged in
  if (!token) {
    window.location.href = "login.html";
    return;
  }

  const callbackbuy = (responseStatus, responseData) => {

    if (responseStatus !== 201) {
      if (responseStatus == 406) {
        alert('not enough money')
      } else if (responseStatus == 409) {
        alert('already owned by user')
      } else if (responseStatus == 401) {
        alert('Log in')
        localStorage.removeItem('token')
        window.location.href = "login.html"
        return;
      } else {
        alert('Error')
      }
    } else {
      alert("buying successful");
    }
  };

  fetchMethod(currentUrl + `/api/shops/pets/${item_id}`, callbackbuy, "POST", null, token);
}