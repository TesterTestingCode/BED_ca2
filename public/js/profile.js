document.addEventListener("DOMContentLoaded", function () {
  const token = localStorage.getItem("token");

  // Check if user is logged in
  if (!token) {
    window.location.href = "login.html";
    return;
  }

  // Account
  Account(token)

  Pet(token)

  PetInv(token);

  Stats(token)


  function Account(token) {
    const callbackaccount = (responseStatus, responseData) => {
      const i = document.getElementById("account");

      if (responseStatus !== 200) {
        if (responseStatus === 401) {
          alert('Session Expired')
          localStorage.removeItem('token')
          window.location.href = 'login.html'
          return;
        }
        i.innerHTML = '<p class="text-red">User data unable to be retrieved</p>';
        return;
      } else {
        i.innerHTML = `
        <p>ID: ${responseData.user_id}</p>
          <p>USERNAME: ${responseData.username}</p>
          <p>EMAIL: ${responseData.email}</p>
        `
      }

      // Display user info

    };

    fetchMethod(currentUrl + "/api/users", callbackaccount, "GET", null, token);
  }

  function Stats(token) {
    const callbackaccount = (responseStatus, responseData) => {
      const i = document.getElementById("stats");

      if (responseStatus !== 200) {
        i.innerHTML = '<p class="text-red">User data unable to be retrieved</p>';
        return;
      } else {
        i.innerHTML = `
        <p>MONEY: $${responseData.currency}</p>
          <p>POINTS: ${responseData.points}</p>
                    <p>JOINED: ${responseData.created_on}</p>

        `
      }

      // Display user info

    };

    fetchMethod(currentUrl + "/api/users", callbackaccount, "GET", null, token);
  }

  function PetInv(token) {
    const callbackaccount = (responseStatus, responseData) => {
      const i = document.getElementById("PetInv");

      if (responseStatus !== 200) {
        i.innerHTML = '<p class="text-red">Pet data cannot be retrieved</p>';
        return;
      }

      // Display user info
      responseData.forEach((item) => {
        const displayItem = document.createElement("div");
        displayItem.className =
          "col-xl-2 col-lg-3 col-md-4 col-sm-6 col-xs-12 p-3";
        displayItem.innerHTML = `
        <div class="card p-3">
          <p>PET ID: ${item.id}</p>
          <p class='line-clip'>NAME: ${item.name}</p>
          <p>MODIFIER: ${item.modifier}</p>
          <button class="btn btn-primary btn-block mb-1" onclick='equip(${item.id})'>Equip</button>
          <button class="btn btn-primary btn-block mb-1" onclick='rename(${item.id}, "${item.name}", ${item.modifier})'>Rename</button>
        </div>
        `;
        i.appendChild(displayItem);
      });


    };

    fetchMethod(currentUrl + "/api/users/pets", callbackaccount, "GET", null, token);
  }

  function Pet(token) {
    const callbackaccount = (responseStatus, responseData) => {
      const i = document.getElementById("petEquiped");


      if (responseStatus !== 201) {
        i.innerHTML = '<p class="text-red">Pet Inventory Data cannot be retrieved</p>';
        return;
      } else {
        i.innerHTML = `
        <p>PET EQUIPPED ID: ${responseData.id}</p>
        <p>NAME: ${responseData.name}</p>
        <p>MODIFIER: ${responseData.modifier}</p>
        `
      }

      // Display user info

    };

    fetchMethod(currentUrl + "/api/users/pets/pet-equipped", callbackaccount, "GET", null, token);
  }


});

function equip(item_id) {

  const token = localStorage.getItem("token");

  // Check if user is logged in
  if (!token) {
    window.location.href = "login.html";
    return;
  }


  const callbackbuy = (responseStatus, responseData) => {

    if (responseStatus !== 201) {
      alert('already equipped by user')
      location.reload()
    } else if (responseStatus == 401) {
      alert('Log in')
      localStorage.removeItem('token')
      window.location.href = "login.html"
      return;
    } else {
      alert("equip successful");
      location.reload()
    }
  };

  fetchMethod(currentUrl + `/api/users/pets/${item_id}`, callbackbuy, "PUT", null, token);
}

function rename(id, currentDetail, modifier) {
  const modal = document.getElementById("editModal");
  const input = document.getElementById("editDetailInput");
  const saveBtn = document.getElementById("saveEditBtn");

  validateForm()

  // Pre-fill the input with the current details
  input.value = currentDetail === "NIL" ? "" : currentDetail;

  modal.style.display = "block";
  function validateForm() {
    // .trim() prevents users from just typing spaces
    const isInvalid = input.value.trim() === "";
    saveBtn.disabled = isInvalid;

    // Optional: Visual cue
    saveBtn.style.opacity = isInvalid ? "0.5" : "1";
  }

  // Check every time the user types
  input.addEventListener('input', validateForm);
  
  // Handle the Save button
  saveBtn.onclick = function () {
    const newName = input.value;
    const token = localStorage.getItem("token");

    if (!token) {
      alert('LOG IN!')

      window.location.href = "login.html";
      return;
    }

    const data = {
      name: newName,
      modifier: modifier
    };

    const callbackEdit = (responseStatus, responseData) => {
      if (responseStatus == 201) {
        alert("Update successful!");
        location.reload(); // Refresh to see the new data
      } else if (responseStatus == 401) {
        alert('Log in')
        localStorage.removeItem('token')
        window.location.href = "login.html"
        return;
      } else {
        alert("Error updating: " + (responseData.error || "Unknown error"));
      }
    };

    // Assuming your backend uses PUT for updates
    fetchMethod(currentUrl + `/api/users/pets/${id}/details`, callbackEdit, "PUT", data, token);
    modal.style.display = "none";
  };
}

function deleteUser(id) {

  const modal = document.getElementById("deleteModal");
  const Btn = document.getElementById("delete");

  // Pre-fill the input with the current details
  modal.style.display = "block";

  // Handle the Save button
  Btn.onclick = function () {
    const token = localStorage.getItem("token");

    if (!token) {
      alert('LOG IN!')
      window.location.href = "login.html";
      return;
    }

    const callbackEdit = (responseStatus, responseData) => {
      if (responseStatus === 204) {
        localStorage.removeItem('token')
        alert("Delete successful!");
        window.location.href = "login.html";
        return;
      } else if (responseStatus === 401) {
        alert("Log In!");
        localStorage.removeItem('token')
        location.reload(); // Refresh to see the new data
      } else {
        alert("Error updating: " + (responseData.error || "Unknown error"));
      }
    };

    fetchMethod(currentUrl + `/api/users/`, callbackEdit, "DELETE", null, token);
    modal.style.display = "none";
  }
}